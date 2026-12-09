import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentRoot = path.join(repoRoot, "content", "areas");

const allowedGrades = new Set(["", "ungraded", "10級", "9級", "8級", "7級", "6級", "5級", "4級", "3級", "2級", "1級", "1段", "1段+", "2段", "2段+", "3段", "4段-", "4段", "5段"]);
const allowedLandings = new Set(["", "unknown", "flat", "rocky", "uneven", "pads needed"]);
const allowedAccess = new Set(["open", "seasonal", "sensitive", "restricted", "closed", "unknown"]);
const allowedAttractionTypes = new Set(["food", "onsen", "cafe", "shop", "viewpoint", "other"]);

async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, "utf8"));
}

function fail(errors, message) {
  errors.push(message);
}

function isTopoPoint(point) {
  return Array.isArray(point)
    && point.length === 2
    && point.every((value) => Number.isFinite(value) && value >= 0 && value <= 100);
}

function isStartHold(point) {
  return Array.isArray(point)
    && (point.length === 2 || point.length === 3)
    && Number.isFinite(point[0]) && point[0] >= 0 && point[0] <= 100
    && Number.isFinite(point[1]) && point[1] >= 0 && point[1] <= 100
    && (point.length === 2 || (Number.isFinite(point[2]) && point[2] > 0 && point[2] <= 50));
}

function isMapCoordinates(coordinates) {
  return coordinates
    && Number.isFinite(coordinates.lat)
    && coordinates.lat >= -90
    && coordinates.lat <= 90
    && Number.isFinite(coordinates.lng)
    && coordinates.lng >= -180
    && coordinates.lng <= 180;
}

function isHttpUrl(value) {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

async function validateArea(areaId, errors) {
  const areaDir = path.join(contentRoot, areaId);
  const area = await readJson(path.join(areaDir, "area.json"));
  const boulderIds = new Set();
  const problemIds = new Set();
  const areaPhotoIds = new Set();

  if (area.id !== areaId) fail(errors, `${areaId}: area.json id must match folder name`);
  if (!Array.isArray(area.boulders)) fail(errors, `${areaId}: area.json needs a boulders array`);
  if ("problems" in area) fail(errors, `${areaId}: move problems out of area.json and into boulder files`);
  if (area.station !== undefined) {
    if (!area.station || typeof area.station !== "object" || Array.isArray(area.station)) {
      fail(errors, `${areaId}: station must be an object`);
    } else if (!area.station.nameEn && !area.station.nameJa && !area.station.name) {
      fail(errors, `${areaId}: station needs nameEn, nameJa, or name`);
    }
  }
  if (area.matRentals !== undefined && !Array.isArray(area.matRentals)) {
    fail(errors, `${areaId}: matRentals must be an array`);
  }
  for (const [index, rental] of (area.matRentals ?? []).entries()) {
    if (!rental.name && !rental.nameEn && !rental.nameJa) {
      fail(errors, `${areaId}: matRentals[${index}] needs a name`);
    }
    if (rental.url !== undefined && !isHttpUrl(rental.url)) {
      fail(errors, `${areaId}: matRentals[${index}] has an invalid url`);
    }
  }
  if (area.parkingLots !== undefined && !Array.isArray(area.parkingLots)) {
    fail(errors, `${areaId}: parkingLots must be an array`);
  }
  for (const [index, lot] of (area.parkingLots ?? []).entries()) {
    if (!lot.name) fail(errors, `${areaId}: parkingLots[${index}] needs a name`);
    if (lot.coordinates !== undefined && !isMapCoordinates(lot.coordinates)) {
      fail(errors, `${areaId}: parkingLots[${index}] has invalid coordinates`);
    }
  }
  if (area.washrooms !== undefined && !Array.isArray(area.washrooms)) {
    fail(errors, `${areaId}: washrooms must be an array`);
  }
  for (const [index, washroom] of (area.washrooms ?? []).entries()) {
    if (!washroom.name) fail(errors, `${areaId}: washrooms[${index}] needs a name`);
    if (!isMapCoordinates(washroom.coordinates)) {
      fail(errors, `${areaId}: washrooms[${index}] needs valid coordinates`);
    }
  }
  if (area.guidebooks !== undefined && !Array.isArray(area.guidebooks)) {
    fail(errors, `${areaId}: guidebooks must be an array`);
  }
  for (const [index, guidebook] of (area.guidebooks ?? []).entries()) {
    if (!guidebook.nameEn && !guidebook.nameJa) {
      fail(errors, `${areaId}: guidebooks[${index}] needs nameEn or nameJa`);
    }
    if (guidebook.purchaseUrl !== undefined && !isHttpUrl(guidebook.purchaseUrl)) {
      fail(errors, `${areaId}: guidebooks[${index}] has an invalid purchaseUrl`);
    }
    if (guidebook.sellers !== undefined && !Array.isArray(guidebook.sellers)) {
      fail(errors, `${areaId}: guidebooks[${index}].sellers must be an array`);
    }
    for (const [sellerIndex, seller] of (guidebook.sellers ?? []).entries()) {
      if (!seller.name && !seller.nameEn && !seller.nameJa) {
        fail(errors, `${areaId}: guidebooks[${index}].sellers[${sellerIndex}] needs a name`);
      }
      if (!isHttpUrl(seller.purchaseUrl)) {
        fail(errors, `${areaId}: guidebooks[${index}].sellers[${sellerIndex}] needs a valid HTTP purchaseUrl`);
      }
    }
    if (!isHttpUrl(guidebook.purchaseUrl) && (guidebook.sellers ?? []).length === 0) {
      fail(errors, `${areaId}: guidebooks[${index}] needs a purchaseUrl or at least one seller`);
    }
  }
  if (area.references !== undefined && !Array.isArray(area.references)) {
    fail(errors, `${areaId}: references must be an array`);
  }
  for (const [index, reference] of (area.references ?? []).entries()) {
    if (!reference.nameEn && !reference.nameJa && !reference.name) {
      fail(errors, `${areaId}: references[${index}] needs a name`);
    }
    if (!isHttpUrl(reference.url)) {
      fail(errors, `${areaId}: references[${index}] needs a valid HTTP url`);
    }
  }
  if (area.attractions !== undefined) {
    if (typeof area.attractions !== "string" || !area.attractions.trim()) {
      fail(errors, `${areaId}: attractions must be a relative path string like "attractions.json"`);
    } else {
      const attractionsPath = path.join(areaDir, area.attractions);
      let attractions;
      try {
        attractions = await readJson(attractionsPath);
      } catch {
        fail(errors, `${areaId}: missing attractions file ${area.attractions}`);
        attractions = null;
      }
      if (attractions) {
        if (attractions.places !== undefined && !Array.isArray(attractions.places)) {
          fail(errors, `${areaId}: attractions.places must be an array`);
        }
        if (attractions.maps !== undefined && !Array.isArray(attractions.maps)) {
          fail(errors, `${areaId}: attractions.maps must be an array`);
        }
        const placeIds = new Set();
        for (const [index, place] of (attractions.places ?? []).entries()) {
          if (!place.id) fail(errors, `${areaId}: attractions.places[${index}] needs an id`);
          else if (placeIds.has(place.id)) fail(errors, `${areaId}: duplicate attraction place id ${place.id}`);
          else placeIds.add(place.id);
          if (!place.nameEn && !place.nameJa && !place.name) {
            fail(errors, `${areaId}: attractions.places[${index}] needs a name`);
          }
          if (!allowedAttractionTypes.has(place.type ?? "")) {
            fail(errors, `${areaId}: attractions.places[${index}] has invalid type ${place.type}`);
          }
          if (place.coordinates !== undefined && !isMapCoordinates(place.coordinates)) {
            fail(errors, `${areaId}: attractions.places[${index}] has invalid coordinates`);
          }
          if (place.googleMapsUrl !== undefined && !isHttpUrl(place.googleMapsUrl)) {
            fail(errors, `${areaId}: attractions.places[${index}] has an invalid googleMapsUrl`);
          }
        }
        for (const [index, map] of (attractions.maps ?? []).entries()) {
          if (!map.nameEn && !map.nameJa && !map.name) {
            fail(errors, `${areaId}: attractions.maps[${index}] needs a name`);
          }
          if (map.type !== undefined && !allowedAttractionTypes.has(map.type)) {
            fail(errors, `${areaId}: attractions.maps[${index}] has invalid type ${map.type}`);
          }
          if (!isHttpUrl(map.url)) {
            fail(errors, `${areaId}: attractions.maps[${index}] needs a valid HTTP url`);
          }
        }
      }
    }
  }

  for (const boulderRef of area.boulders ?? []) {
    const boulderPath = path.join(areaDir, boulderRef);
    const boulder = await readJson(boulderPath);

    if (boulderIds.has(boulder.id)) fail(errors, `${areaId}: duplicate boulder id ${boulder.id}`);
    boulderIds.add(boulder.id);
    if (boulder.accessStatus !== undefined && !allowedAccess.has(boulder.accessStatus)) {
      fail(errors, `${areaId}/${boulder.id}: invalid accessStatus ${boulder.accessStatus}`);
    }
    if ("dangerousLanding" in boulder && typeof boulder.dangerousLanding !== "boolean") {
      fail(errors, `${areaId}/${boulder.id}: dangerousLanding must be a boolean`);
    }

    for (const photo of boulder.photos ?? []) {
      if (areaPhotoIds.has(photo.id)) fail(errors, `${areaId}: duplicate photo id ${photo.id}`);
      areaPhotoIds.add(photo.id);
      if (!photo.src) fail(errors, `${areaId}/${boulder.id}/${photo.id}: photo src is required`);
      if (typeof photo.src === "string" && photo.src.startsWith("data:")) {
        fail(errors, `${areaId}/${boulder.id}/${photo.id}: photo src must be an asset path, not embedded image data`);
      }
      if (photo.imageBase64 || photo.optimizedForContribution) {
        fail(errors, `${areaId}/${boulder.id}/${photo.id}: remove contribution image data and save the optimized JPEG to ${photo.src || "the photo path"}`);
      }
    }

    for (const problem of boulder.problems ?? []) {
      if (problemIds.has(problem.id)) fail(errors, `${areaId}: duplicate problem id ${problem.id}`);
      problemIds.add(problem.id);
      if (problem.id.endsWith("-draft")) fail(errors, `${areaId}/${boulder.id}/${problem.id}: draft photo placeholders are not publishable problems`);
      if (!allowedGrades.has(problem.grade)) fail(errors, `${areaId}/${boulder.id}/${problem.id}: invalid grade ${problem.grade}`);
      if (!allowedLandings.has(problem.landing ?? "")) fail(errors, `${areaId}/${boulder.id}/${problem.id}: invalid landing ${problem.landing}`);
      if ("dangerousLanding" in problem && typeof problem.dangerousLanding !== "boolean") {
        fail(errors, `${areaId}/${boulder.id}/${problem.id}: dangerousLanding must be a boolean`);
      }
      if ("firstAscensionist" in problem && typeof problem.firstAscensionist !== "string") {
        fail(errors, `${areaId}/${boulder.id}/${problem.id}: firstAscensionist must be a string when present`);
      }
      if (problem.photoId && !areaPhotoIds.has(problem.photoId)) {
        fail(errors, `${areaId}/${boulder.id}/${problem.id}: missing photo ${problem.photoId}`);
      }
      if (problem.segments !== undefined) {
        const segments = problem.segments;
        const seenPhotos = new Set();
        if (!Array.isArray(segments) || segments.length < 2) {
          fail(errors, `${areaId}/${boulder.id}/${problem.id}: segments must list at least two photo lines`);
        } else {
          segments.forEach((segment, index) => {
            const photoId = String(segment?.photoId ?? "");
            if (!photoId || !areaPhotoIds.has(photoId)) {
              fail(errors, `${areaId}/${boulder.id}/${problem.id}: segments[${index}] is missing photo ${photoId || "(blank)"}`);
            } else if (seenPhotos.has(photoId)) {
              fail(errors, `${areaId}/${boulder.id}/${problem.id}: segments repeat photo ${photoId}`);
            } else {
              seenPhotos.add(photoId);
            }
            const line = segment?.line;
            const validLine = Array.isArray(line) && line.length > 0 && line.every(isTopoPoint);
            if (!validLine) {
              fail(errors, `${areaId}/${boulder.id}/${problem.id}: segments[${index}].line must be [x, y] percentage points`);
            }
          });
          if (problem.photoId && segments[0]?.photoId && problem.photoId !== segments[0].photoId) {
            fail(errors, `${areaId}/${boulder.id}/${problem.id}: photoId must match the first segment`);
          }
        }
      }
      if (problem.startHolds !== undefined) {
        const validStartHolds = Array.isArray(problem.startHolds) && problem.startHolds.every(isStartHold);
        if (!validStartHolds) {
          fail(errors, `${areaId}/${boulder.id}/${problem.id}: startHolds must be [x, y] or [x, y, r] percentage points`);
        }
      }
      if (problem.restrictedHolds !== undefined) {
        const validRestrictedHolds = Array.isArray(problem.restrictedHolds) && problem.restrictedHolds.every(isTopoPoint);
        if (!validRestrictedHolds) {
          fail(errors, `${areaId}/${boulder.id}/${problem.id}: restrictedHolds must be [x, y] percentage points`);
        }
      }
      if (problem.restrictedLines !== undefined) {
        const validRestrictedLines = Array.isArray(problem.restrictedLines)
          && problem.restrictedLines.every((line) => Array.isArray(line) && line.length >= 2 && line.every(isTopoPoint));
        if (!validRestrictedLines) {
          fail(errors, `${areaId}/${boulder.id}/${problem.id}: restrictedLines must contain lines of at least two [x, y] percentage points`);
        }
      }
    }
  }
}

async function main() {
  const errors = [];
  const entries = await readdir(contentRoot);

  for (const entry of entries) {
    const entryPath = path.join(contentRoot, entry);
    if ((await stat(entryPath)).isDirectory()) await validateArea(entry, errors);
  }

  if (errors.length > 0) {
    console.error(errors.join("\n"));
    process.exit(1);
  }

  console.log("Content validation passed");
}

await main();
