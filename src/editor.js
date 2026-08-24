const editorState = {
  area: null,
  boulder: null,
  photo: null,
  selectedProblemId: null,
  drawing: false,
  drawingToolsExpanded: false,
  draftMode: "line",
  draftPoints: [],
  draftStartHolds: [],
  draftRestrictedHolds: [],
  draftRestrictedLines: [],
  selectedStartHoldIndex: null,
  restrictionNote: ""
};

const DEFAULT_START_AREA_RADIUS = 4;
const MAX_START_AREA_RADIUS = 16;
const RESTRICTED_SECTION_DOUBLE_CLICK_MS = 350;
const RESTRICTED_SECTION_DOUBLE_CLICK_DISTANCE = 0.8;

let lastRestrictedLineClick = null;

const app = document.querySelector("#editorApp");
let editorBoulderMapInstance = null;
let editorBoulderMarkers = new Map();
const GRADE_OPTIONS = ["", "10級", "9級", "8級", "7級", "6級", "5級", "4級", "3級", "2級", "1級", "1段", "1段+", "2段", "2段+", "3段", "4段-", "4段", "5段"];
const LANDING_OPTIONS = ["", "unknown", "flat", "rocky", "uneven", "pads needed"];
const STYLE_OPTIONS = ["slab", "steep", "power", "technical", "crack", "arete", "crimp", "pockets", "highball"];
const STYLE_CATEGORY_ALIASES = {
  slab: "slab",
  steep: "steep",
  overhang: "steep",
  power: "power",
  powerful: "power",
  compression: "power",
  dyno: "power",
  jump: "power",
  technical: "technical",
  "technical face": "technical",
  face: "technical",
  arete: "arete",
  kante: "arete",
  mantle: "technical",
  traverse: "technical",
  "sit start": "technical",
  classic: "crimp",
  crimpy: "crimp",
  crimp: "crimp",
  crimps: "crimp",
  crack: "crack",
  pocket: "pockets",
  pockets: "pockets",
  friction: "technical",
  highball: "highball"
};

function pointsAttribute(points) {
  return points.map((point) => {
    const hold = normalizeStartHold(point) ?? { x: point[0], y: point[1] };
    return `${hold.x},${hold.y}`;
  }).join(" ");
}

function normalizeStartHold(hold) {
  if (Array.isArray(hold) && hold.length >= 2) {
    const x = Number(hold[0]);
    const y = Number(hold[1]);
    const radius = Number(hold[2]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    return {
      x,
      y,
      r: Number.isFinite(radius) && radius > 0 ? radius : 0
    };
  }

  if (hold && typeof hold === "object") {
    const x = Number(hold.x);
    const y = Number(hold.y);
    const radius = Number(hold.r ?? hold.radius);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
    return {
      x,
      y,
      r: Number.isFinite(radius) && radius > 0 ? radius : 0
    };
  }

  return null;
}

function serializeStartHold(hold) {
  const normalized = normalizeStartHold(hold);
  if (!normalized) return null;
  const x = Number(normalized.x.toFixed(1));
  const y = Number(normalized.y.toFixed(1));
  if (normalized.r > 0) return [x, y, Number(normalized.r.toFixed(1))];
  return [x, y];
}

function startHoldPoint(hold) {
  const normalized = normalizeStartHold(hold);
  return normalized ? [normalized.x, normalized.y] : null;
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function optionList(options, selectedValue) {
  const values = [...new Set([...options, selectedValue].filter((value) => value !== undefined && value !== null))];
  return values.map((value) => `<option value="${escapeHtml(value)}" ${value === selectedValue ? "selected" : ""}>${value || "Select"}</option>`).join("");
}

function styleTokens(value = "") {
  if (!value) return [];
  return String(value)
    .split(/\s*,\s*/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function styleCategory(value = "") {
  return STYLE_CATEGORY_ALIASES[String(value).trim().toLowerCase()] ?? "";
}

function renderStyleChoices(problem) {
  const selected = new Set(styleTokens(problem?.style).map(styleCategory).filter(Boolean));
  return `
    <div class="style-choice-grid" id="problemStyleChoices">
      ${STYLE_OPTIONS.map((style) => `
        <label class="style-choice ${selected.has(style) ? "active" : ""}">
          <input type="checkbox" value="${escapeHtml(style)}" ${selected.has(style) ? "checked" : ""}>
          <span>${escapeHtml(style)}</span>
        </label>
      `).join("")}
    </div>
  `;
}

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "new-problem";
}

function selectedProblem() {
  return editorState.boulder?.problems?.find((problem) => problem.id === editorState.selectedProblemId) ?? null;
}

function uniqueBoulderId(base) {
  const boulderBase = slugify(base).replace(/^new-problem$/, "new-boulder");
  let id = boulderBase;
  let index = 2;
  const boulders = editorState.area?.boulders ?? [];
  while (boulders.some((boulder) => boulder.id === id)) {
    id = `${boulderBase}-${index}`;
    index += 1;
  }
  return id;
}

function nextGuideLetter() {
  const used = new Set((editorState.area?.boulders ?? []).map((boulder) => String(boulder.guideLetter ?? "").toUpperCase()));
  return "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").find((letter) => !used.has(letter)) ?? "";
}

function createNewBoulder() {
  if (!editorState.area) return;
  commitDraftToSelectedProblem();

  const id = uniqueBoulderId(`${editorState.area.id}-new-boulder`);
  const boulder = {
    id,
    guideLetter: nextGuideLetter(),
    nameJa: "新しい岩",
    nameEn: "New Boulder",
    map: { x: 50, y: 50 },
    problems: [],
    photos: []
  };

  editorState.area.boulders ??= [];
  editorState.area.boulders.push(boulder);
  editorState.boulder = boulder;
  editorState.photo = null;
  editorState.selectedProblemId = null;
  editorState.drawing = false;
  resetDraft();
  renderEditor();
}

function draftRestrictedLinePointCount() {
  return editorState.draftRestrictedLines.reduce((count, line) => count + line.length, 0);
}

function completeDraftRestrictedLines() {
  return editorState.draftRestrictedLines
    .filter((line) => line.length > 1)
    .map((line) => line.map((point) => [...point]));
}

function currentRestrictedDraftLine() {
  if (editorState.draftRestrictedLines.length === 0) editorState.draftRestrictedLines.push([]);
  return editorState.draftRestrictedLines[editorState.draftRestrictedLines.length - 1];
}

function restrictedLineGroupAt(problem, groupIndex) {
  if (!Number.isInteger(groupIndex) || groupIndex < 0) return undefined;
  const committed = problem?.restrictedLines ?? [];
  if (groupIndex < committed.length) return committed[groupIndex];
  return editorState.draftRestrictedLines[groupIndex - committed.length];
}

function startNewRestrictedSection() {
  const current = editorState.draftRestrictedLines.at(-1);
  if (!current || current.length < 2) return false;
  editorState.draftRestrictedLines.push([]);
  lastRestrictedLineClick = null;
  return true;
}

function undoRestrictedLinePoint() {
  while (editorState.draftRestrictedLines.length > 0) {
    const current = editorState.draftRestrictedLines[editorState.draftRestrictedLines.length - 1];
    if (current.length === 0) {
      editorState.draftRestrictedLines.pop();
      continue;
    }
    current.pop();
    if (current.length === 0 && editorState.draftRestrictedLines.length > 1) {
      editorState.draftRestrictedLines.pop();
    }
    return;
  }
}

function addRestrictedLinePoint(point) {
  const now = Date.now();
  const previous = lastRestrictedLineClick;
  lastRestrictedLineClick = { point, at: now };

  const isDoubleClick = previous
    && now - previous.at <= RESTRICTED_SECTION_DOUBLE_CLICK_MS
    && Math.hypot(point[0] - previous.point[0], point[1] - previous.point[1]) <= RESTRICTED_SECTION_DOUBLE_CLICK_DISTANCE;

  if (isDoubleClick) {
    startNewRestrictedSection();
    return;
  }

  currentRestrictedDraftLine().push(point);
}

function renderDraftRestrictedLines() {
  return editorState.draftRestrictedLines.map((line, index) => {
    if (line.length === 0) return "";
    const last = line[line.length - 1];
    const isCurrent = index === editorState.draftRestrictedLines.length - 1;
    return `
      <g class="topo-restricted-line draft">
        ${line.length > 1 ? `<polyline points="${pointsAttribute(line)}"></polyline>` : ""}
        ${isCurrent || line.length === 1 ? `<circle cx="${last[0]}" cy="${last[1]}" r="1.15"></circle>` : ""}
      </g>
    `;
  }).join("");
}

function draftPointCount() {
  return editorState.draftPoints.length
    + editorState.draftStartHolds.length
    + editorState.draftRestrictedHolds.length
    + draftRestrictedLinePointCount();
}

function editablePoints(problem, field, draftPoints) {
  if (draftPoints.length > 0) return draftPoints;
  return Array.isArray(problem?.[field]) ? problem[field] : [];
}

function removeNearestPoint(point) {
  const problem = selectedProblem();
  if (!problem) return false;

  const pointGroups = [
    editablePoints(problem, "line", editorState.draftPoints),
    editablePoints(problem, "startHolds", editorState.draftStartHolds),
    editablePoints(problem, "restrictedHolds", editorState.draftRestrictedHolds),
    ...editorState.draftRestrictedLines,
    ...(problem.restrictedLines ?? [])
  ];
  let nearest = null;

  pointGroups.forEach((points) => {
    points.forEach((candidate, index) => {
      const candidatePoint = startHoldPoint(candidate) ?? candidate;
      const distance = Math.hypot(candidatePoint[0] - point[0], candidatePoint[1] - point[1]);
      if (!nearest || distance < nearest.distance) nearest = { points, index, distance };
    });
  });

  if (!nearest || nearest.distance > 7) return false;
  nearest.points.splice(nearest.index, 1);
  return true;
}

function selectedPhotoPreviewSrc() {
  return editorState.photo?.previewSrc ?? editorState.photo?.src ?? editorState.photo?.originalSrc ?? "";
}

function photoThumbSrc(photo) {
  return photo?.previewSrc ?? photo?.thumb ?? photo?.src ?? photo?.originalSrc ?? "";
}

function topoPhotoFrameStyle(photo) {
  const width = Number(photo?.width);
  const height = Number(photo?.height);

  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return "";
  }

  const maxWidth = Math.round((width / height) * 640);
  return ` style="--topo-photo-aspect: ${width} / ${height}; --topo-photo-max-width: ${maxWidth}px;"`;
}

function photoForBoulderJson(photo) {
  if (!photo) return null;
  const {
    previewSrc: _previewSrc,
    thumb: _thumb,
    originalSrc: _originalSrc,
    sourceSrc,
    sourceFileName: _sourceFileName,
    ...sourcePhoto
  } = photo;

  return {
    ...sourcePhoto,
    id: photo.id,
    src: sourceSrc ?? photo.src,
    caption: photo.caption ?? "",
    width: photo.width ?? null,
    height: photo.height ?? null
  };
}

function problemForBoulderJson(problem) {
  if (!problem) return null;
  const sourceProblem = {
    ...problem,
    photoId: problem.photoId ?? editorState.photo?.id ?? "",
    line: problem.line ?? []
  };

  if (!sourceProblem.firstAscensionist) delete sourceProblem.firstAscensionist;
  return sourceProblem;
}

function boulderJson() {
  const problem = selectedProblem();
  const problems = (editorState.boulder?.problems ?? []).map((item) => {
    const sourceProblem = problemForBoulderJson(item);
    if (!problem || item.id !== problem.id) return sourceProblem;

    return {
      ...sourceProblem,
      line: editorState.draftPoints.length > 0 ? editorState.draftPoints : sourceProblem.line,
      startHolds: editorState.draftStartHolds.length > 0
        ? editorState.draftStartHolds.map((hold) => serializeStartHold(hold)).filter(Boolean)
        : sourceProblem.startHolds,
      restrictedHolds: editorState.draftRestrictedHolds.length > 0 ? editorState.draftRestrictedHolds : sourceProblem.restrictedHolds,
      restrictedLines: (() => {
        const draftLines = completeDraftRestrictedLines();
        return draftLines.length > 0
          ? [...(sourceProblem.restrictedLines ?? []), ...draftLines]
          : sourceProblem.restrictedLines;
      })(),
      restrictionNote: editorState.restrictionNote
    };
  });

  const sourceBoulder = {
    ...editorState.boulder,
    photos: (editorState.boulder?.photos ?? []).map(photoForBoulderJson),
    problems
  };

  return JSON.stringify(sourceBoulder, null, 2);
}

function markerPoint(point, className) {
  const hold = normalizeStartHold(point) ?? { x: point?.[0], y: point?.[1], r: 0 };
  const areaClass = hold.r > 0 ? " area" : "";
  return `<span class="topo-marker ${className}${areaClass}" style="left:${hold.x}%;top:${hold.y}%;"></span>`;
}

function deletePointMarker(point, kind, index, groupIndex = "") {
  const hold = normalizeStartHold(point) ?? { x: point?.[0], y: point?.[1] };
  return `<span class="topo-marker editor-point-target ${kind}-point" data-point-kind="${kind}" data-point-index="${index}" data-point-group="${groupIndex}" style="left:${hold.x}%;top:${hold.y}%;"></span>`;
}

function clampPercent(value) {
  const number = Number.parseFloat(value);
  if (Number.isNaN(number)) return 50;
  return Number(Math.max(0, Math.min(100, number)).toFixed(1));
}

function roundCoordinate(value) {
  const number = Number.parseFloat(value);
  if (Number.isNaN(number)) return null;
  return Number(number.toFixed(6));
}

function boulderLatLng(area, boulder) {
  if (boulder?.coordinates) return [boulder.coordinates.lat, boulder.coordinates.lng];
  if (!boulder?.map) return null;

  const origin = area?.coordinates;
  const local = boulder?.map ?? { x: 50, y: 50 };
  if (!origin) return null;

  return [
    origin.lat + ((50 - local.y) / 50) * 0.0038,
    origin.lng + ((local.x - 50) / 50) * 0.0048
  ];
}

function localMapFromCoordinates(area, coordinates) {
  const origin = area?.coordinates;
  if (!origin || !coordinates) return { x: 50, y: 50 };

  return {
    x: clampPercent(50 + ((coordinates.lng - origin.lng) / 0.0048) * 50),
    y: clampPercent(50 - ((coordinates.lat - origin.lat) / 0.0038) * 50)
  };
}

function renderEditorBoulderMap() {
  const boulders = editorState.area?.boulders ?? [];
  const selected = editorState.boulder;
  if (boulders.length === 0 || !selected) return "";
  const selectedCoordinates = selected.coordinates ?? null;

  return `
    <div class="editor-map-card">
      <div class="editor-map-header">
        <div>
          <p class="eyebrow">Area boulders</p>
          <strong>${escapeHtml(selected.guideLetter ? `${selected.guideLetter}. ${selected.nameJa}` : selected.nameJa)}</strong>
        </div>
        <span class="chip">${boulders.length}</span>
      </div>
      <div class="local-map real-map editor-boulder-map" id="editorBoulderMap" aria-label="Editable boulder GPS map">
        <div class="map-fallback" aria-hidden="true">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path class="map-river wide" d="M8 68 C25 58 42 62 58 51 C70 43 82 40 94 34"></path>
            <path class="map-trail" d="M16 80 C24 68 38 62 51 55 C62 49 73 39 84 25"></path>
          </svg>
          ${boulders.map((boulder) => `
            <button
              class="boulder-pin editor-boulder-pin ${boulder.id === selected.id ? "active" : ""}"
              type="button"
              style="left:${clampPercent(boulder.map?.x ?? 50)}%;top:${clampPercent(boulder.map?.y ?? 50)}%;"
              data-boulder-id="${escapeHtml(boulder.id)}"
              aria-label="${escapeHtml(`Select ${boulder.nameJa}`)}">
              <span>${escapeHtml(boulder.guideLetter ?? "")}</span>
              <strong>${escapeHtml(boulder.nameJa)}</strong>
            </button>
          `).join("")}
        </div>
      </div>
      <div class="tool-row editor-map-fields">
        <label class="editor-guide-field">
          <span class="json-label">Guide</span>
          <input data-boulder-field="guideLetter" value="${escapeHtml(selected.guideLetter ?? "")}" maxlength="3">
        </label>
        <label>
          <span class="json-label">Japanese name</span>
          <input data-boulder-field="nameJa" value="${escapeHtml(selected.nameJa ?? "")}">
        </label>
        <label>
          <span class="json-label">English name</span>
          <input data-boulder-field="nameEn" value="${escapeHtml(selected.nameEn ?? "")}">
        </label>
      </div>
      <div class="tool-row editor-map-fields editor-coordinate-fields">
        <label>
          <span class="json-label">Latitude</span>
          <input id="boulderLat" type="number" step="0.000001" value="${selectedCoordinates ? roundCoordinate(selectedCoordinates.lat) ?? "" : ""}">
        </label>
        <label>
          <span class="json-label">Longitude</span>
          <input id="boulderLng" type="number" step="0.000001" value="${selectedCoordinates ? roundCoordinate(selectedCoordinates.lng) ?? "" : ""}">
        </label>
      </div>
    </div>
  `;
}

function renderPhotoUpload(id = "photoUploadEmpty") {
  return `
    <div class="photo-upload-card">
      <div>
        <p class="eyebrow">Boulder photo</p>
        <strong>Add a topo photo</strong>
        <p class="summary">Upload a local image, then draw new problem lines against it.</p>
      </div>
      <label class="photo-upload-target" for="${id}">
        <span>Choose photo</span>
        <input id="${id}" type="file" accept="image/*" data-photo-upload>
      </label>
    </div>
  `;
}

function renderPhotoTabs() {
  const photos = editorState.boulder?.photos ?? [];
  if (photos.length === 0) return "";
  return `
    <div class="photo-tabs editor-photo-tabs" aria-label="Boulder photos">
      ${photos.map((photo, index) => `
        <button class="photo-tab ${photo.id === editorState.photo?.id ? "active" : ""}" data-photo-id="${photo.id}" title="${escapeHtml(photo.caption)}">
          <img src="${escapeHtml(photoThumbSrc(photo))}" alt="" loading="lazy" decoding="async">
          <span>${index + 1}</span>
        </button>
      `).join("")}
    </div>
  `;
}

function resetDraft() {
  editorState.draftPoints = [];
  editorState.draftStartHolds = [];
  editorState.draftRestrictedHolds = [];
  editorState.draftRestrictedLines = [];
  editorState.selectedStartHoldIndex = null;
  lastRestrictedLineClick = null;
  editorState.restrictionNote = "";
}

function ensureDraftStartHolds() {
  if (editorState.draftStartHolds.length > 0) return editorState.draftStartHolds;
  const problem = selectedProblem();
  const existing = (problem?.startHolds ?? []).map((hold) => serializeStartHold(hold)).filter(Boolean);
  editorState.draftStartHolds = existing.length > 0
    ? existing
    : [serializeStartHold(problem?.line?.[0])].filter(Boolean);
  return editorState.draftStartHolds;
}

function nearestStartHoldIndex(point, maxDistance = 3, holds = editorState.draftStartHolds) {
  let nearest = null;
  holds.forEach((hold, index) => {
    const normalized = normalizeStartHold(hold);
    if (!normalized) return;
    const distance = Math.max(0, Math.hypot(point[0] - normalized.x, point[1] - normalized.y) - (normalized.r || 0));
    if (distance <= maxDistance && (!nearest || distance < nearest.distance)) nearest = { index, distance };
  });
  return nearest?.index ?? null;
}

function activateStartHold(index) {
  ensureDraftStartHolds();
  if (!Number.isInteger(index) || !editorState.draftStartHolds[index]) return false;
  editorState.draftMode = "start";
  editorState.drawing = true;
  editorState.drawingToolsExpanded = true;
  editorState.selectedStartHoldIndex = index;
  return true;
}

function selectedDraftStartHold() {
  const holds = editorState.draftStartHolds;
  if (!holds.length) return null;
  const index = Number.isInteger(editorState.selectedStartHoldIndex)
    ? editorState.selectedStartHoldIndex
    : holds.length - 1;
  return holds[index] ? { hold: holds[index], index } : null;
}

function setSelectedStartRadius(radius) {
  ensureDraftStartHolds();
  const selected = selectedDraftStartHold();
  if (!selected) return;
  const normalized = normalizeStartHold(selected.hold);
  if (!normalized) return;
  const nextRadius = Math.max(0, Math.min(MAX_START_AREA_RADIUS, Number(radius) || 0));
  editorState.draftStartHolds[selected.index] = serializeStartHold({
    x: normalized.x,
    y: normalized.y,
    r: nextRadius
  });
  editorState.selectedStartHoldIndex = selected.index;
}

function renderStartAreaCircles(holds, { active = false, selectedIndex = null, showPreview = false } = {}) {
  return holds.map((hold, index) => {
    const normalized = normalizeStartHold(hold);
    if (!normalized) return "";
    const selected = selectedIndex === index;
    const radius = normalized.r > 0
      ? normalized.r
      : (showPreview && selected ? DEFAULT_START_AREA_RADIUS : 0);
    if (!(radius > 0)) return "";
    return `
      <g class="topo-start-area ${active ? "active" : ""} ${selected ? "selected" : ""} ${normalized.r > 0 ? "" : "preview"}" data-start-index="${index}">
        <circle cx="${normalized.x}" cy="${normalized.y}" r="${radius}"></circle>
      </g>
    `;
  }).join("");
}

function renderStartRadiusHandle(hold, index) {
  const normalized = normalizeStartHold(hold);
  if (!normalized) return "";
  const radius = normalized.r > 0 ? normalized.r : DEFAULT_START_AREA_RADIUS;
  return `
    <button class="topo-start-radius-handle" type="button" data-start-index="${index}" style="left:${normalized.x + radius}%;top:${normalized.y}%;" title="Drag to resize matched start" aria-label="Resize matched start area"></button>
  `;
}

function commitDraftToSelectedProblem() {
  const problem = selectedProblem();
  if (!problem) return;

  if (editorState.draftPoints.length > 0) {
    problem.line = editorState.draftPoints.map((point) => [...point]);
    if (editorState.photo?.id) problem.photoId = editorState.photo.id;
  }
  if (editorState.draftStartHolds.length > 0) {
    problem.startHolds = editorState.draftStartHolds.map((hold) => serializeStartHold(hold)).filter(Boolean);
  }
  if (editorState.draftRestrictedHolds.length > 0) {
    problem.restrictedHolds = editorState.draftRestrictedHolds.map((point) => [...point]);
  }
  const draftRestrictedLines = completeDraftRestrictedLines();
  if (draftRestrictedLines.length > 0) {
    problem.restrictedLines ??= [];
    problem.restrictedLines.push(...draftRestrictedLines);
    editorState.draftRestrictedLines = [];
  }
  problem.restrictionNote = editorState.restrictionNote;
}

function uniquePhotoId(base) {
  const photoBase = slugify(base).replace(/^new-problem$/, "photo") || "photo";
  let id = photoBase;
  let index = 2;
  const photos = editorState.boulder.photos ?? [];
  while (photos.some((photo) => photo.id === id)) {
    id = `${photoBase}-${index}`;
    index += 1;
  }
  return id;
}

function assetPathForPhoto(file, photoId) {
  const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  return `assets/areas/${editorState.area.id}/boulders/${editorState.boulder.id}/${slugify(photoId)}.${extension}`;
}

function hydratePhotoDimensions(photo) {
  const previewSrc = photo?.previewSrc ?? photo?.src ?? "";
  if (!photo || !previewSrc || (photo.width && photo.height)) return;

  const image = new Image();
  image.addEventListener("load", () => {
    photo.width = image.naturalWidth;
    photo.height = image.naturalHeight;
    renderEditor();
  }, { once: true });
  image.src = previewSrc;
}

function syncSelectedPhotoDimensions(image) {
  const photo = editorState.photo;
  if (!photo || !image?.naturalWidth || !image?.naturalHeight) return;
  if (photo.width === image.naturalWidth && photo.height === image.naturalHeight) return;

  photo.width = image.naturalWidth;
  photo.height = image.naturalHeight;
  renderEditor();
}

function addUploadedPhoto(file) {
  if (!file || !file.type.startsWith("image/")) return;
  const baseName = file.name.replace(/\.[^.]+$/, "");
  const id = uniquePhotoId(`${editorState.boulder.id}-${baseName}`);
  let previewSrc = file.previewSrc ?? "";
  if (!previewSrc) {
    try {
      previewSrc = URL.createObjectURL(file);
    } catch {
      previewSrc = "";
    }
  }
  const photo = {
    id,
    src: assetPathForPhoto(file, id),
    previewSrc,
    caption: baseName || "Uploaded topo photo",
    sourceFileName: file.name
  };

  editorState.boulder.photos ??= [];
  editorState.boulder.photos.push(photo);
  editorState.photo = photo;
  editorState.selectedProblemId = null;
  editorState.drawing = false;
  resetDraft();
  renderEditor();
  hydratePhotoDimensions(photo);
}

function renderEditor() {
  if (!editorState.area || !editorState.boulder) {
    app.innerHTML = `<section class="detail-panel"><h2>Editor target not found</h2><p class="summary">Return to an area and open the editor from a boulder photo.</p></section>`;
    return;
  }

  const allProblems = editorState.boulder.problems ?? [];
  const photoProblems = editorState.photo
    ? (editorState.boulder.problems ?? []).filter((problem) => problem.photoId === editorState.photo.id)
    : [];
  editorState.selectedProblemId ??= photoProblems[0]?.id ?? null;
  const activeProblem = allProblems.find((problem) => problem.id === editorState.selectedProblemId) ?? null;
  const activeProblemOnPhoto = activeProblem?.photoId === editorState.photo?.id;
  const photoActiveProblem = activeProblemOnPhoto ? activeProblem : null;
  const editableLinePoints = editablePoints(photoActiveProblem, "line", editorState.draftPoints);
  const editableStartPoints = editablePoints(photoActiveProblem, "startHolds", editorState.draftStartHolds);
  const editableRestrictedPoints = editablePoints(photoActiveProblem, "restrictedHolds", editorState.draftRestrictedHolds);
  const editableRestrictedLines = photoActiveProblem?.restrictedLines ?? [];
  const editingStarts = editorState.draftMode === "start";
  const selectedStart = editingStarts ? selectedDraftStartHold() : null;
  const selectedStartRadius = selectedStart ? (normalizeStartHold(selectedStart.hold)?.r ?? 0) : 0;
  if (!editorState.restrictionNote) editorState.restrictionNote = activeProblem?.restrictionNote ?? "";

  const startModeHelp = editingStarts
    ? "Click to place a start hold. Select one, then drag the handle or use the radius slider for a matched start area."
    : (editorState.draftMode === "delete"
      ? "Tap a highlighted point to remove it."
      : (editorState.draftMode === "restricted-line"
        ? "Click along an off-limits section. Double-click or tap + to start another disconnected section, then apply."
        : (editorState.drawing ? "Click points from the start toward the topout." : "Choose a drawing mode to begin.")));

  app.innerHTML = `
    <section class="detail-panel editor-panel">
      <div class="detail-titlebar">
        <div>
          <p class="eyebrow">${editorState.area.nameJa}</p>
          <h2>${editorState.boulder.nameJa}</h2>
          <p class="subtitle">${editorState.boulder.nameEn}${editorState.photo ? ` · ${editorState.photo.caption}` : " · No photo selected"}</p>
        </div>
        <div class="topo-head-actions">
          <button class="secondary-action" id="newBoulder" type="button">New boulder</button>
          <label class="secondary-action photo-upload-button" for="photoUploadHeader">Add photo</label>
          <input class="visually-hidden" id="photoUploadHeader" type="file" accept="image/*">
          <button class="secondary-action" id="newProblem" ${!editorState.photo ? "disabled" : ""}>New problem</button>
        </div>
      </div>

      <div class="topo-workbench editor-workbench">
        <div class="editor-photo-stack">
          ${editorState.photo ? `
            <div class="topo-stage ${editorState.drawing ? "drawing" : ""}" id="topoStage"${topoPhotoFrameStyle(editorState.photo)}>
              <img src="${escapeHtml(selectedPhotoPreviewSrc())}" alt="${editorState.boulder.nameJa} topo photo" decoding="async" fetchpriority="high">
              <svg class="topo-overlay" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="Boulder problem lines">
                ${photoProblems.map((problem) => {
                  const isActive = problem.id === editorState.selectedProblemId;
                  const starts = isActive && editorState.draftStartHolds.length > 0
                    ? editorState.draftStartHolds
                    : (problem.startHolds?.length > 0 ? problem.startHolds : []);
                  return `
                    ${renderStartAreaCircles(starts, {
                      active: isActive,
                      selectedIndex: isActive && editingStarts ? selectedStart?.index ?? null : null,
                      showPreview: isActive && editingStarts
                    })}
                    <g class="topo-line ${isActive ? "active" : ""}" data-problem-id="${problem.id}">
                      <polyline points="${pointsAttribute(problem.line)}"></polyline>
                    </g>
                  `;
                }).join("")}
                ${editorState.draftPoints.length > 0 ? `
                  <g class="topo-line draft active">
                    <polyline points="${pointsAttribute(editorState.draftPoints)}"></polyline>
                  </g>
                ` : ""}
                ${(photoActiveProblem?.restrictedLines ?? []).map((line) => `
                  <g class="topo-restricted-line">
                    <polyline points="${pointsAttribute(line)}"></polyline>
                  </g>
                `).join("")}
                ${renderDraftRestrictedLines()}
              </svg>
              <div class="topo-marker-layer" aria-hidden="true">
                ${photoProblems.flatMap((problem) => {
                  const isActive = problem.id === editorState.selectedProblemId;
                  const starts = isActive && editorState.draftStartHolds.length > 0
                    ? []
                    : (problem.startHolds?.length > 0 ? problem.startHolds : (problem.line?.[0] ? [problem.line[0]] : []));
                  const end = problem.line?.at(-1);
                  const index = allProblems.findIndex((item) => item.id === problem.id);
                  return [
                    ...starts.map((point) => markerPoint(point, `start ${isActive ? "active" : ""}`)),
                    end ? `<span class="topo-number ${isActive ? "active" : ""}" style="left:${end[0]}%;top:${Math.max(4, end[1] - 3)}%;">${index + 1}</span>` : "",
                    ...(isActive ? (problem.restrictedHolds ?? []).map((point) => markerPoint(point, "restricted")) : [])
                  ].join("");
                }).join("")}
                ${editorState.draftStartHolds.map((point, index) => `
                  <button class="topo-marker start active ${normalizeStartHold(point)?.r > 0 ? "area" : ""} ${editorState.selectedStartHoldIndex === index ? "selected" : ""}" type="button" data-start-index="${index}" style="left:${normalizeStartHold(point)?.x}%;top:${normalizeStartHold(point)?.y}%;">
                    ${editorState.draftStartHolds.length > 1 ? `<i>S</i>` : ""}
                  </button>
                `).join("")}
                ${editingStarts && selectedStart ? renderStartRadiusHandle(selectedStart.hold, selectedStart.index) : ""}
                ${editorState.draftRestrictedHolds.map((point) => markerPoint(point, "restricted")).join("")}
                ${editorState.draftMode === "delete" ? [
                  ...editableLinePoints.map((point, index) => deletePointMarker(point, "line", index)),
                  ...editableStartPoints.map((point, index) => deletePointMarker(point, "start", index)),
                  ...editableRestrictedPoints.map((point, index) => deletePointMarker(point, "restricted", index)),
                  ...[...editableRestrictedLines, ...editorState.draftRestrictedLines].flatMap((line, groupIndex) => line.map((point, index) => deletePointMarker(point, "restricted-line", index, groupIndex)))
                ].join("") : ""}
              </div>
              <div class="editor-canvas-tools ${editorState.drawingToolsExpanded ? "expanded" : ""}" id="editorCanvasTools">
                <div class="editor-canvas-toolbar" role="toolbar" aria-label="Topo drawing tools">
                  <button class="editor-tool-button ${editorState.draftMode === "line" ? "active" : ""}" data-draft-mode="line" title="Draw problem line" aria-label="Draw problem line" ${!activeProblem ? "disabled" : ""}>
                    <span aria-hidden="true">╱</span><small>Line</small>
                  </button>
                  <button class="editor-tool-button ${editorState.draftMode === "start" ? "active" : ""}" data-draft-mode="start" title="Add start holds" aria-label="Add start holds" ${!activeProblem ? "disabled" : ""}>
                    <span aria-hidden="true">○</span><small>Start</small>
                  </button>
                  <button class="editor-tool-button ${editorState.draftMode === "restricted" ? "active" : ""}" data-draft-mode="restricted" title="Mark off-limits holds" aria-label="Mark off-limits holds" ${!activeProblem ? "disabled" : ""}>
                    <span aria-hidden="true">⊘</span><small>Off</small>
                  </button>
                  <button class="editor-tool-button ${editorState.draftMode === "restricted-line" ? "active" : ""}" data-draft-mode="restricted-line" title="Draw off-limits sections" aria-label="Draw off-limits sections" ${!activeProblem ? "disabled" : ""}>
                    <span aria-hidden="true">╱̸</span><small>Boundary</small>
                  </button>
                  ${editorState.draftMode === "restricted-line" ? `
                    <button class="editor-tool-button icon-only" id="newRestrictedSection" title="Start a new disconnected off-limits section" aria-label="Start a new disconnected off-limits section" ${(editorState.draftRestrictedLines.at(-1)?.length ?? 0) < 2 ? "disabled" : ""}>
                      <span aria-hidden="true">＋</span>
                    </button>
                  ` : ""}
                  <button class="editor-tool-button ${editorState.draftMode === "delete" ? "active" : ""}" data-draft-mode="delete" title="Delete points" aria-label="Delete points" ${!activeProblem ? "disabled" : ""}>
                    <span aria-hidden="true">⌫</span><small>Delete</small>
                  </button>
                  <span class="editor-tool-divider" aria-hidden="true"></span>
                  <button class="editor-tool-button icon-only" id="undoPoint" title="Undo last point" aria-label="Undo last point" ${draftPointCount() === 0 || editorState.draftMode === "delete" ? "disabled" : ""}>
                    <span aria-hidden="true">↶</span>
                  </button>
                  <button class="editor-tool-button icon-only apply" id="applyDraft" title="Apply draft" aria-label="Apply draft" ${!activeProblem || draftPointCount() === 0 || (editorState.draftMode === "restricted-line" && completeDraftRestrictedLines().length === 0) ? "disabled" : ""}>
                    <span aria-hidden="true">✓</span>
                  </button>
                  <button class="editor-tool-button icon-only" id="drawToggle" title="${editorState.drawing ? "Finish drawing" : "Start drawing"}" aria-label="${editorState.drawing ? "Finish drawing" : "Start drawing"}" ${!activeProblem ? "disabled" : ""}>
                    <span aria-hidden="true">${editorState.drawing ? "■" : "✎"}</span>
                  </button>
                  <button class="editor-tool-button icon-only" id="drawingToolsToggle" title="${editorState.drawingToolsExpanded ? "Minimize drawing controls" : "More drawing controls"}" aria-label="${editorState.drawingToolsExpanded ? "Minimize drawing controls" : "More drawing controls"}" aria-expanded="${editorState.drawingToolsExpanded}">
                    <span aria-hidden="true">${editorState.drawingToolsExpanded ? "⌃" : "•••"}</span>
                  </button>
                </div>
                ${editorState.drawingToolsExpanded || editingStarts ? `
                  <div class="editor-canvas-drawer">
                    <div class="editor-drawer-head">
                      <p>${startModeHelp}</p>
                      <button class="editor-tool-button icon-only" id="clearDraft" title="Clear draft" aria-label="Clear draft" ${draftPointCount() === 0 ? "disabled" : ""}>
                        <span aria-hidden="true">×</span>
                      </button>
                    </div>
                    ${editingStarts ? `
                      <div class="editor-start-radius-controls ${selectedStart ? "" : "disabled"}">
                        <div class="editor-start-radius-head">
                          <label for="startHoldRadius">Matched start radius</label>
                          <strong>${selectedStartRadius > 0 ? selectedStartRadius.toFixed(1) : "Point"}</strong>
                        </div>
                        <input id="startHoldRadius" type="range" min="0" max="${MAX_START_AREA_RADIUS}" step="0.5" value="${selectedStartRadius}" ${selectedStart ? "" : "disabled"}>
                        <div class="editor-start-radius-actions">
                          <button class="editor-tool-button" id="makeMatchedStart" type="button" ${selectedStart ? "" : "disabled"}>Matched area</button>
                          <button class="editor-tool-button" id="makePointStart" type="button" ${selectedStart && selectedStartRadius > 0 ? "" : "disabled"}>Point hold</button>
                        </div>
                      </div>
                    ` : ""}
                    <label for="restrictionNote">Off-limits note</label>
                    <textarea id="restrictionNote" rows="2" placeholder="Optional note about restricted holds or sections">${escapeHtml(editorState.restrictionNote)}</textarea>
                  </div>
                ` : ""}
              </div>
            </div>
          ` : renderPhotoUpload("photoUploadEmpty")}
          ${renderPhotoTabs()}
        </div>

        <div class="topo-sidebar">
          ${renderEditorBoulderMap()}

          <div class="problem-list topo-problems">
            ${allProblems.map((problem, index) => `
              <button class="problem-row problem-select ${problem.id === editorState.selectedProblemId ? "active" : ""}" data-problem-id="${problem.id}">
                <div>
                  <strong>${index + 1}. ${problem.nameJa}</strong>
                  <p class="subtitle">${problem.nameEn} · ${problem.style}</p>
                </div>
                <span class="chip">${problem.grade}</span>
              </button>
            `).join("") || `<div class="topo-empty small">No problems on this boulder yet.</div>`}
          </div>

          <div class="editor-tools">
            ${activeProblem ? `
              <div class="problem-form">
                <label class="json-label" for="problemNameJa">Japanese name</label>
                <input id="problemNameJa" data-problem-field="nameJa" value="${escapeHtml(activeProblem.nameJa)}">
                <label class="json-label" for="problemNameEn">English name</label>
                <input id="problemNameEn" data-problem-field="nameEn" value="${escapeHtml(activeProblem.nameEn)}">
                <label class="json-label" for="problemFirstAscensionist">First ascensionist</label>
                <input id="problemFirstAscensionist" data-problem-field="firstAscensionist" value="${escapeHtml(activeProblem.firstAscensionist ?? "")}" placeholder="Optional">
                <div class="tool-row">
                  <div>
                    <label class="json-label" for="problemGrade">Grade</label>
                    <select id="problemGrade" data-problem-field="grade">
                      ${optionList(GRADE_OPTIONS, activeProblem.grade ?? "")}
                    </select>
                  </div>
                  <div>
                    <label class="json-label" for="problemLanding">Landing</label>
                    <select id="problemLanding" data-problem-field="landing">
                      ${optionList(LANDING_OPTIONS, activeProblem.landing ?? "")}
                    </select>
                  </div>
                </div>
                <label class="json-label">Style tags</label>
                ${renderStyleChoices(activeProblem)}
              </div>
            ` : ""}
            <div class="tool-row">
              <button class="secondary-action danger-action" id="deleteProblem" ${!activeProblem ? "disabled" : ""}>Delete problem</button>
            </div>
            <label class="json-label" for="lineJson">Boulder JSON</label>
            <textarea id="lineJson" readonly>${boulderJson()}</textarea>
            <button class="secondary-action full-width" id="copyLineJson">Copy boulder JSON</button>
          </div>
        </div>
      </div>
    </section>
  `;

  bindEditorEvents();
  initEditorBoulderMap();
}

function selectEditorBoulder(boulderId) {
  const nextBoulder = editorState.area?.boulders?.find((boulder) => boulder.id === boulderId);
  if (!nextBoulder || nextBoulder.id === editorState.boulder?.id) return;

  commitDraftToSelectedProblem();
  editorState.boulder = nextBoulder;
  editorState.photo = nextBoulder.photos?.find((photo) => photo.id === editorState.photo?.id) ?? nextBoulder.photos?.[0] ?? null;
  editorState.selectedProblemId = null;
  editorState.drawing = false;
  resetDraft();
  renderEditor();
}

function updateSelectedBoulderCoordinates(lat, lng) {
  if (!editorState.boulder) return;

  const coordinates = {
    lat: roundCoordinate(lat),
    lng: roundCoordinate(lng)
  };
  if (coordinates.lat === null || coordinates.lng === null) return;

  editorState.boulder.coordinates = coordinates;
  editorState.boulder.map = localMapFromCoordinates(editorState.area, coordinates);

  editorBoulderMarkers.get(editorState.boulder.id)?.setLatLng([coordinates.lat, coordinates.lng]);

  const latInput = app.querySelector("#boulderLat");
  const lngInput = app.querySelector("#boulderLng");
  if (latInput) latInput.value = coordinates.lat;
  if (lngInput) lngInput.value = coordinates.lng;

  const textarea = app.querySelector("#lineJson");
  if (textarea) textarea.value = boulderJson();
}

function initEditorBoulderMap() {
  const container = app.querySelector("#editorBoulderMap");
  if (!container || !editorState.area) return;

  if (editorBoulderMapInstance) {
    editorBoulderMapInstance.remove();
    editorBoulderMapInstance = null;
    editorBoulderMarkers = new Map();
  }

  if (!window.L) {
    container.classList.add("leaflet-unavailable");
    return;
  }

  const map = window.L.map(container, {
    attributionControl: true,
    scrollWheelZoom: true,
    zoomControl: false
  });
  editorBoulderMapInstance = map;
  container.classList.add("leaflet-ready");

  window.L.control.zoom({ position: "bottomright" }).addTo(map);
  window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  const bounds = [];
  (editorState.area.boulders ?? []).forEach((boulder) => {
    const latLng = boulderLatLng(editorState.area, boulder);
    if (!latLng) return;
    bounds.push(latLng);

    const isActive = boulder.id === editorState.boulder?.id;
    const marker = window.L.marker(latLng, {
      draggable: isActive,
      icon: window.L.divIcon({
        className: `boulder-map-marker ${isActive ? "active" : ""}`,
        html: `<span>${escapeHtml(boulder.guideLetter ?? "")}</span><strong>${escapeHtml(boulder.nameJa)}</strong>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      }),
      title: `${boulder.nameJa} / ${boulder.nameEn}`
    });

    marker.on("click", () => selectEditorBoulder(boulder.id));
    marker.on("dragend", () => {
      const position = marker.getLatLng();
      updateSelectedBoulderCoordinates(position.lat, position.lng);
    });
    marker.addTo(map);
    editorBoulderMarkers.set(boulder.id, marker);
  });

  map.on("click", (event) => {
    updateSelectedBoulderCoordinates(event.latlng.lat, event.latlng.lng);
  });

  if (bounds.length > 1) {
    map.fitBounds(bounds, { padding: [36, 36], maxZoom: 18 });
  } else if (bounds.length === 1) {
    map.setView(bounds[0], 17);
  } else if (editorState.area.coordinates) {
    map.setView([editorState.area.coordinates.lat, editorState.area.coordinates.lng], 16);
  }

  setTimeout(() => map.invalidateSize(), 0);
}

function bindEditorEvents() {
  const topoImage = app.querySelector("#topoStage img");
  if (topoImage) {
    if (topoImage.complete) syncSelectedPhotoDimensions(topoImage);
    else topoImage.addEventListener("load", () => syncSelectedPhotoDimensions(topoImage), { once: true });
  }

  app.querySelector("#editorCanvasTools")?.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  app.querySelector("#newBoulder")?.addEventListener("click", createNewBoulder);

  app.querySelectorAll("[data-boulder-field]").forEach((input) => {
    const updateBoulderField = () => {
      if (!editorState.boulder) return;
      editorState.boulder[input.dataset.boulderField] = input.value;
      const textarea = app.querySelector("#lineJson");
      if (textarea) textarea.value = boulderJson();
    };

    input.addEventListener("input", updateBoulderField);
    input.addEventListener("change", () => {
      updateBoulderField();
      renderEditor();
    });
  });

  app.querySelectorAll(".editor-boulder-pin").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      selectEditorBoulder(button.dataset.boulderId);
    });
  });

  ["#boulderLat", "#boulderLng"].forEach((selector) => {
    app.querySelector(selector)?.addEventListener("input", () => {
      updateSelectedBoulderCoordinates(
        app.querySelector("#boulderLat")?.value,
        app.querySelector("#boulderLng")?.value
      );
    });
  });

  app.querySelectorAll("[data-photo-upload]").forEach((input) => {
    input.addEventListener("change", () => {
      addUploadedPhoto(input.files?.[0]);
    });
  });

  app.querySelector("#photoUploadHeader")?.addEventListener("change", (event) => {
    addUploadedPhoto(event.target.files?.[0]);
  });

  app.querySelectorAll(".photo-tab").forEach((button) => {
    button.addEventListener("click", () => {
      commitDraftToSelectedProblem();
      editorState.photo = editorState.boulder.photos.find((photo) => photo.id === button.dataset.photoId) ?? editorState.photo;
      resetDraft();
      renderEditor();
    });
  });

  app.querySelectorAll(".problem-select").forEach((button) => {
    button.addEventListener("click", () => {
      commitDraftToSelectedProblem();
      const problem = editorState.boulder.problems.find((item) => item.id === button.dataset.problemId);
      editorState.selectedProblemId = problem?.id ?? null;
      resetDraft();
      renderEditor();
    });
  });

  app.querySelector("#newProblem")?.addEventListener("click", () => {
    if (!editorState.photo) return;
    editorState.boulder.problems ??= [];
    const base = slugify(`new-${editorState.boulder.nameEn ?? editorState.boulder.id}-${editorState.boulder.problems.length + 1}`);
    let id = base;
    let index = 2;
    while (editorState.boulder.problems.some((problem) => problem.id === id)) {
      id = `${base}-${index}`;
      index += 1;
    }

    const problem = {
      id,
      nameJa: "新しい課題",
      nameEn: "New Problem",
      firstAscensionist: "",
      grade: "",
      style: "",
      landing: "",
      photoId: editorState.photo.id,
      line: [],
      startHolds: [],
      restrictedHolds: [],
      restrictedLines: [],
      restrictionNote: ""
    };

    editorState.boulder.problems.push(problem);
    editorState.selectedProblemId = problem.id;
    resetDraft();
    renderEditor();
  });

  app.querySelectorAll("[data-problem-field]").forEach((input) => {
    const updateProblemField = () => {
      const problem = selectedProblem();
      if (!problem) return;
      const field = input.dataset.problemField;
      problem[field] = input.value;

      const selectedButton = app.querySelector(`.problem-select[data-problem-id="${CSS.escape(editorState.selectedProblemId)}"]`);
      if (selectedButton) {
        selectedButton.querySelector("strong").textContent = `${[...app.querySelectorAll(".problem-select")].indexOf(selectedButton) + 1}. ${problem.nameJa}`;
        selectedButton.querySelector(".subtitle").textContent = `${problem.nameEn} · ${problem.style}`;
        selectedButton.querySelector(".chip").textContent = problem.grade;
      }

      const textarea = app.querySelector("#lineJson");
      if (textarea) textarea.value = boulderJson();
    };

    input.addEventListener("input", updateProblemField);
    input.addEventListener("change", updateProblemField);
  });

  app.querySelectorAll("#problemStyleChoices input").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const problem = selectedProblem();
      if (!problem) return;
      const styles = [...app.querySelectorAll("#problemStyleChoices input:checked")].map((item) => item.value);
      problem.style = styles.join(", ");
      app.querySelectorAll("#problemStyleChoices .style-choice").forEach((label) => {
        label.classList.toggle("active", label.querySelector("input").checked);
      });

      const selectedButton = app.querySelector(`.problem-select[data-problem-id="${CSS.escape(editorState.selectedProblemId)}"]`);
      if (selectedButton) selectedButton.querySelector(".subtitle").textContent = `${problem.nameEn} · ${problem.style}`;

      const textarea = app.querySelector("#lineJson");
      if (textarea) textarea.value = boulderJson();
    });
  });

  app.querySelectorAll("[data-draft-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      editorState.draftMode = button.dataset.draftMode;
      editorState.drawing = true;
      lastRestrictedLineClick = null;
      if (editorState.draftMode === "start") {
        ensureDraftStartHolds();
        editorState.selectedStartHoldIndex = editorState.draftStartHolds.length
          ? editorState.draftStartHolds.length - 1
          : null;
        editorState.drawingToolsExpanded = true;
      }
      renderEditor();
    });
  });

  app.querySelector("#drawToggle")?.addEventListener("click", () => {
    editorState.drawing = !editorState.drawing;
    renderEditor();
  });

  app.querySelector("#drawingToolsToggle")?.addEventListener("click", () => {
    editorState.drawingToolsExpanded = !editorState.drawingToolsExpanded;
    renderEditor();
  });

  app.querySelector("#undoPoint")?.addEventListener("click", () => {
    if (editorState.draftMode === "start") {
      editorState.draftStartHolds.pop();
      editorState.selectedStartHoldIndex = editorState.draftStartHolds.length
        ? editorState.draftStartHolds.length - 1
        : null;
    } else if (editorState.draftMode === "restricted") editorState.draftRestrictedHolds.pop();
    else if (editorState.draftMode === "restricted-line") undoRestrictedLinePoint();
    else editorState.draftPoints.pop();
    renderEditor();
  });

  app.querySelector("#newRestrictedSection")?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!startNewRestrictedSection()) return;
    renderEditor();
  });

  app.querySelector("#clearDraft")?.addEventListener("click", () => {
    editorState.draftPoints = [];
    editorState.draftStartHolds = [];
    editorState.draftRestrictedHolds = [];
    editorState.draftRestrictedLines = [];
    editorState.selectedStartHoldIndex = null;
    lastRestrictedLineClick = null;
    renderEditor();
  });

  app.querySelector("#applyDraft")?.addEventListener("click", () => {
    if (!selectedProblem()) return;
    commitDraftToSelectedProblem();
    editorState.draftPoints = [];
    editorState.draftStartHolds = [];
    editorState.draftRestrictedHolds = [];
    editorState.draftRestrictedLines = [];
    editorState.selectedStartHoldIndex = null;
    lastRestrictedLineClick = null;
    renderEditor();
  });

  const syncStartRadiusUi = (radius) => {
    const selected = selectedDraftStartHold();
    if (!selected) return;
    const center = normalizeStartHold(selected.hold);
    if (!center) return;

    let areaGroup = app.querySelector(`.topo-start-area[data-start-index="${selected.index}"]`);
    if (radius > 0) {
      if (areaGroup) {
        areaGroup.querySelector("circle")?.setAttribute("r", String(radius));
      } else {
        const overlay = app.querySelector(".topo-overlay");
        overlay?.insertAdjacentHTML("afterbegin", `
          <g class="topo-start-area active selected" data-start-index="${selected.index}">
            <circle cx="${center.x}" cy="${center.y}" r="${radius}"></circle>
          </g>
        `);
        areaGroup = app.querySelector(`.topo-start-area[data-start-index="${selected.index}"]`);
      }
    } else {
      areaGroup?.remove();
    }

    const handle = app.querySelector(".topo-start-radius-handle");
    if (handle) {
      const handleRadius = radius > 0 ? radius : DEFAULT_START_AREA_RADIUS;
      handle.style.left = `${center.x + handleRadius}%`;
      handle.style.top = `${center.y}%`;
    }

    const slider = app.querySelector("#startHoldRadius");
    if (slider) slider.value = String(radius);
    const label = app.querySelector(".editor-start-radius-head strong");
    if (label) label.textContent = radius > 0 ? Number(radius).toFixed(1) : "Point";

    const marker = app.querySelector(`.topo-marker.start[data-start-index="${selected.index}"]`);
    marker?.classList.toggle("area", radius > 0);
  };

  app.querySelector("#startHoldRadius")?.addEventListener("input", (event) => {
    const radius = Number(event.target.value) || 0;
    setSelectedStartRadius(radius);
    syncStartRadiusUi(radius);
  });

  app.querySelector("#startHoldRadius")?.addEventListener("change", () => {
    renderEditor();
  });

  app.querySelector("#makeMatchedStart")?.addEventListener("click", () => {
    const selected = selectedDraftStartHold();
    const current = selected ? (normalizeStartHold(selected.hold)?.r ?? 0) : 0;
    setSelectedStartRadius(current > 0 ? current : DEFAULT_START_AREA_RADIUS);
    renderEditor();
  });

  app.querySelector("#makePointStart")?.addEventListener("click", () => {
    setSelectedStartRadius(0);
    renderEditor();
  });

  app.querySelectorAll(".topo-marker.start").forEach((marker) => {
    marker.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      ensureDraftStartHolds();
      const indexFromData = Number.parseInt(marker.dataset.startIndex ?? "", 10);
      const index = Number.isInteger(indexFromData)
        ? indexFromData
        : nearestStartHoldIndex([
          Number.parseFloat(marker.style.left),
          Number.parseFloat(marker.style.top)
        ]);
      if (!activateStartHold(index ?? 0)) return;
      renderEditor();
    });
  });

  app.querySelector(".topo-start-radius-handle")?.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const stage = app.querySelector("#topoStage");
    if (!stage) return;

    editorState.selectedStartHoldIndex = Number.parseInt(event.currentTarget.dataset.startIndex ?? "", 10);
    const selected = selectedDraftStartHold();
    const center = selected ? normalizeStartHold(selected.hold) : null;
    if (!center) return;

    const onPointerMove = (moveEvent) => {
      const rect = stage.getBoundingClientRect();
      const x = ((moveEvent.clientX - rect.left) / rect.width) * 100;
      const y = ((moveEvent.clientY - rect.top) / rect.height) * 100;
      const radius = Math.max(0.5, Math.min(MAX_START_AREA_RADIUS, Math.hypot(x - center.x, y - center.y)));
      setSelectedStartRadius(radius);
      syncStartRadiusUi(Number(radius.toFixed(1)));
    };

    const stopDragging = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", stopDragging);
      renderEditor();
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", stopDragging);
  });

  app.querySelector("#deleteProblem")?.addEventListener("click", () => {
    const problem = selectedProblem();
    if (!problem) return;
    editorState.boulder.problems = editorState.boulder.problems.filter((item) => item.id !== problem.id);
    editorState.selectedProblemId = editorState.boulder.problems.find((item) => item.photoId === editorState.photo.id)?.id ?? null;
    resetDraft();
    renderEditor();
  });

  app.querySelector("#restrictionNote")?.addEventListener("input", (event) => {
    editorState.restrictionNote = event.target.value;
    const textarea = app.querySelector("#lineJson");
    if (textarea) textarea.value = boulderJson();
  });

  app.querySelector("#copyLineJson")?.addEventListener("click", async () => {
    const textarea = app.querySelector("#lineJson");
    commitDraftToSelectedProblem();
    textarea.value = boulderJson();
    textarea.select();
    await navigator.clipboard?.writeText(textarea.value).catch(() => document.execCommand("copy"));
  });

  app.querySelector("#topoStage")?.addEventListener("click", (event) => {
    if (event.target.closest?.(".editor-canvas-tools, .topo-start-radius-handle, .topo-marker.start")) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
    const point = [Number(x.toFixed(1)), Number(y.toFixed(1))];
    const startArea = event.target.closest?.(".topo-start-area");

    if (startArea || !editorState.drawing || editorState.draftMode === "start") {
      const problem = selectedProblem();
      const holds = editorState.draftStartHolds.length > 0
        ? editorState.draftStartHolds
        : (problem?.startHolds?.length > 0 ? problem.startHolds : [problem?.line?.[0]].filter(Boolean));
      const indexFromData = Number.parseInt(startArea?.dataset.startIndex ?? "", 10);
      const existingIndex = Number.isInteger(indexFromData)
        ? indexFromData
        : nearestStartHoldIndex(point, 3, holds);
      if (existingIndex !== null) {
        activateStartHold(existingIndex);
        renderEditor();
        return;
      }
      if (startArea || !editorState.drawing) return;
    }

    if (editorState.draftMode === "delete") {
      const target = event.target.closest?.(".editor-point-target");
      const pointGroups = {
        line: editablePoints(selectedProblem(), "line", editorState.draftPoints),
        start: editablePoints(selectedProblem(), "startHolds", editorState.draftStartHolds),
        restricted: editablePoints(selectedProblem(), "restrictedHolds", editorState.draftRestrictedHolds),
        "restricted-line": restrictedLineGroupAt(selectedProblem(), Number.parseInt(target?.dataset.pointGroup ?? "", 10))
      };
      const targetPoints = pointGroups[target?.dataset.pointKind];
      const targetIndex = Number.parseInt(target?.dataset.pointIndex ?? "", 10);
      if (targetPoints && Number.isInteger(targetIndex)) targetPoints.splice(targetIndex, 1);
      else removeNearestPoint(point);
      const problem = selectedProblem();
      if (problem?.restrictedLines) problem.restrictedLines = problem.restrictedLines.filter((line) => line.length > 1);
      editorState.draftRestrictedLines = editorState.draftRestrictedLines.filter((line) => line.length > 0);
    } else if (editorState.draftMode === "start") {
      ensureDraftStartHolds();
      editorState.draftStartHolds.push(point);
      editorState.selectedStartHoldIndex = editorState.draftStartHolds.length - 1;
    } else if (editorState.draftMode === "restricted") editorState.draftRestrictedHolds.push(point);
    else if (editorState.draftMode === "restricted-line") addRestrictedLinePoint(point);
    else editorState.draftPoints.push(point);
    renderEditor();
  });
}

async function initEditor() {
  const params = new URLSearchParams(window.location.search);
  const response = await fetch("data/areas.json");
  const areas = await response.json();
  const area = areas.find((item) => item.id === (params.get("area") ?? "mitake")) ?? areas[0];
  const boulder = area?.boulders?.find((item) => item.id === (params.get("boulder") ?? "ninja-iwa")) ?? area?.boulders?.[0];
  const photo = boulder?.photos?.find((item) => item.id === params.get("photo")) ?? boulder?.photos?.[0] ?? null;

  editorState.area = area;
  editorState.boulder = boulder;
  editorState.photo = photo;
  renderEditor();
}

void initEditor();
