import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const execFileAsync = promisify(execFile);
let sharp = null;
try {
  sharp = require("sharp");
} catch {
  // Asset optimization is optional for data-only content builds.
}
const pythonExecutable = process.env.OPENTOPO_PYTHON ?? process.env.PYTHON ?? "python3";
let imageOptimizer = sharp ? "sharp" : "original";
const contentRoot = path.join(repoRoot, "content", "areas");
const sourceAssetRoot = path.join(repoRoot, "assets");
const publicRoot = path.join(repoRoot, "public");
const publicDataRoot = path.join(publicRoot, "data");
const publicAssetRoot = path.join(publicRoot, "assets");
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);

const gradeOrder = ["10級", "9級", "8級", "7級", "6級", "5級", "4級", "3級", "2級", "1級", "1段", "1段+", "2段", "2段+", "3段", "4段-", "4段", "5段"];

function prettyJson(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, "utf8"));
}

function gradeRank(grade) {
  const index = gradeOrder.indexOf(grade);
  return index === -1 ? Number.POSITIVE_INFINITY : index;
}

function allProblems(area) {
  return (area.boulders ?? []).flatMap((boulder) =>
    (boulder.problems ?? []).map((problem) => ({
      ...problem,
      boulderId: boulder.id,
      boulderNameJa: boulder.nameJa,
      boulderNameEn: boulder.nameEn
    }))
  );
}

function areaSummary(area) {
  const problems = allProblems(area);
  const ranked = problems
    .map((problem) => problem.grade)
    .filter((grade) => grade && grade !== "ungraded")
    .sort((a, b) => gradeRank(a) - gradeRank(b));
  const problemCount = area.problemCount ?? problems.length;

  return {
    id: area.id,
    nameJa: area.nameJa,
    nameEn: area.nameEn,
    prefecture: area.prefecture,
    region: area.region,
    coordinates: area.coordinates,
    accessStatus: area.accessStatus,
    approachMinutes: area.approachMinutes,
    trainFriendly: area.trainFriendly,
    toilets: area.toilets,
    parking: area.parking,
    parkingLots: area.parkingLots ?? [],
    washrooms: area.washrooms ?? [],
    guidebooks: area.guidebooks ?? [],
    attractions: area.attractions,
    rockTypes: area.rockTypes ?? [],
    styles: area.styles ?? [],
    updated: area.updated,
    problemCount,
    loadedProblemCount: problems.length,
    gradeMin: ranked[0] ?? area.gradeMin ?? "",
    gradeMax: ranked.at(-1) ?? area.gradeMax ?? "",
    rules: area.rules ?? []
  };
}

function publicAssetPath(assetPath) {
  return assetPath.split(path.sep).join("/");
}

function optimizedPhotoPath(runtimeSrc, suffix) {
  const parsed = path.posix.parse(runtimeSrc);
  return path.posix.join(parsed.dir, `${parsed.name}-${suffix}.webp`);
}

function jpegPhotoPath(runtimeSrc, suffix) {
  const parsed = path.posix.parse(runtimeSrc);
  return path.posix.join(parsed.dir, `${parsed.name}-${suffix}.jpg`);
}

function runtimePhoto(areaId, photo) {
  const source = photo.src ?? "";
  const runtimeSrc = source.startsWith("assets/")
    ? source
    : `assets/areas/${areaId}/${source}`;
  const displaySrc = photo.displaySrc ?? (sharp
    ? optimizedPhotoPath(runtimeSrc, "display")
    : imageOptimizer === "pillow"
      ? jpegPhotoPath(runtimeSrc, "display")
      : runtimeSrc);
  const thumbSrc = photo.thumb ?? (sharp
    ? optimizedPhotoPath(runtimeSrc, "thumb")
    : imageOptimizer === "pillow"
      ? jpegPhotoPath(runtimeSrc, "thumb")
      : displaySrc);

  return {
    ...photo,
    sourceSrc: source,
    originalSrc: runtimeSrc,
    src: displaySrc,
    thumb: thumbSrc
  };
}

async function buildAttractions(areaDir, attractionsRef) {
  if (!attractionsRef) return undefined;
  const attractions = await readJson(path.join(areaDir, attractionsRef));
  return {
    sourceFile: attractionsRef,
    places: attractions.places ?? [],
    maps: attractions.maps ?? []
  };
}

async function buildArea(areaId) {
  const areaDir = path.join(contentRoot, areaId);
  const sourceArea = await readJson(path.join(areaDir, "area.json"));
  const { problems: _areaProblems, attractions: attractionsRef, ...area } = sourceArea;
  const boulders = [];

  for (const boulderRef of area.boulders ?? []) {
    const boulder = await readJson(path.join(areaDir, boulderRef));
    boulders.push({
      ...boulder,
      sourceFile: boulderRef,
      photos: (boulder.photos ?? []).map((photo) => runtimePhoto(area.id, photo))
    });
  }

  const attractions = await buildAttractions(areaDir, attractionsRef);

  return {
    ...area,
    ...(attractions ? { attractions } : {}),
    boulders,
    problemCount: area.problemCount ?? allProblems({ ...area, boulders }).length,
    loadedProblemCount: allProblems({ ...area, boulders }).length
  };
}

async function optimizeImage(sourcePath, outputPath, width, quality) {
  if (!sharp) return;
  await mkdir(path.dirname(outputPath), { recursive: true });
  await sharp(sourcePath)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(outputPath);
}

async function detectPillow() {
  if (sharp) return false;
  try {
    await execFileAsync(pythonExecutable, ["-c", "from PIL import Image"]);
    return true;
  } catch {
    return false;
  }
}

async function optimizeImageWithPillow(sourcePath, outputPath, width, quality) {
  await mkdir(path.dirname(outputPath), { recursive: true });
  await execFileAsync(pythonExecutable, [
    "-c",
    [
      "from PIL import Image, ImageOps",
      "import sys",
      "src, out, width, quality = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])",
      "image = ImageOps.exif_transpose(Image.open(src)).convert('RGB')",
      "if image.width > width:",
      "    height = round(image.height * (width / image.width))",
      "    image = image.resize((width, height), Image.Resampling.LANCZOS)",
      "image.save(out, 'JPEG', quality=quality, optimize=True, progressive=True)"
    ].join("\n"),
    sourcePath,
    outputPath,
    String(width),
    String(quality)
  ]);
}

async function copyOptimizedAssets(sourceDir = sourceAssetRoot, targetDir = publicAssetRoot) {
  await mkdir(targetDir, { recursive: true });
  const entries = await readdir(sourceDir, { withFileTypes: true });

  for (const entry of entries) {
    const sourcePath = path.join(sourceDir, entry.name);
    const targetPath = path.join(targetDir, entry.name);

    if (entry.isDirectory()) {
      await copyOptimizedAssets(sourcePath, targetPath);
      continue;
    }

    const extension = path.extname(entry.name).toLowerCase();
    if (!imageExtensions.has(extension)) {
      await cp(sourcePath, targetPath);
      continue;
    }

    const relativeSource = publicAssetPath(path.relative(sourceAssetRoot, sourcePath));
    const runtimeSrc = `assets/${relativeSource}`;
    if (sharp) {
      // Source assets are already capped (~1200px); keep display near that and emit small thumbs.
      await optimizeImage(sourcePath, path.join(publicRoot, optimizedPhotoPath(runtimeSrc, "display")), 1200, 72);
      await optimizeImage(sourcePath, path.join(publicRoot, optimizedPhotoPath(runtimeSrc, "thumb")), 180, 56);
    } else if (imageOptimizer === "pillow") {
      await optimizeImageWithPillow(sourcePath, path.join(publicRoot, jpegPhotoPath(runtimeSrc, "display")), 1200, 82);
      await optimizeImageWithPillow(sourcePath, path.join(publicRoot, jpegPhotoPath(runtimeSrc, "thumb")), 180, 70);
    }
  }
}

async function copyAssets() {
  if (imageOptimizer === "original") {
    console.warn("Copying original assets because no image optimizer is available.");
    await rm(publicAssetRoot, { recursive: true, force: true });
    await cp(sourceAssetRoot, publicAssetRoot, { recursive: true });
    return;
  }

  await rm(publicAssetRoot, { recursive: true, force: true });
  await mkdir(publicAssetRoot, { recursive: true });
  await copyOptimizedAssets();
}

async function buildAllAreas() {
  const entries = await readdir(contentRoot);
  const areaIds = [];

  await rm(publicDataRoot, { recursive: true, force: true });
  await mkdir(path.join(publicDataRoot, "areas"), { recursive: true });

  for (const entry of entries) {
    const entryPath = path.join(contentRoot, entry);
    if (!(await stat(entryPath)).isDirectory()) continue;

    const area = await buildArea(entry);
    areaIds.push(area.id);
    await writeFile(path.join(publicDataRoot, "areas", `${area.id}.json`), prettyJson(area));
  }

  const index = [];
  const bundles = [];
  for (const areaId of areaIds) {
    const area = await readJson(path.join(publicDataRoot, "areas", `${areaId}.json`));
    index.push(areaSummary(area));
    bundles.push(area);
  }

  await writeFile(path.join(publicDataRoot, "areas.index.json"), prettyJson(index));
  await writeFile(path.join(publicDataRoot, "areas.json"), prettyJson(bundles));
}

async function main() {
  if (!sharp && await detectPillow()) {
    imageOptimizer = "pillow";
  }

  await buildAllAreas();
  await copyAssets();

  const index = await readJson(path.join(publicDataRoot, "areas.index.json"));
  console.log(`Built ${index.length} area bundles into ${path.relative(repoRoot, publicDataRoot)}`);
}

await main();
