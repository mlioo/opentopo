const editorState = {
  area: null,
  boulder: null,
  photo: null,
  selectedProblemId: null,
  drawing: false,
  editing: true,
  draftMode: "line",
  draftHydratedProblemId: null,
  draftPoints: [],
  draftStartHolds: [],
  draftRestrictedHolds: [],
  draftRestrictedLines: [],
  selectedStartHoldIndex: null,
  restrictionNote: "",
  canvasToolsPosition: null,
  problemQuery: "",
  areaBouldersOpen: false,
  dirtyBoulderIds: new Set(),
  jsonScope: "current"
};

const DEFAULT_START_AREA_RADIUS = 4;
const MAX_START_AREA_RADIUS = 16;
const VERTEX_HIT_DISTANCE = 2.4;
const LINE_INSERT_DISTANCE = 2.6;
const RESTRICTED_SECTION_DOUBLE_CLICK_MS = 350;
const RESTRICTED_SECTION_DOUBLE_CLICK_DISTANCE = 0.8;

let lastRestrictedLineClick = null;
let lastSeededLineOrigin = null;
let ignoreMapClickUntil = 0;
let ignorePhotoClickUntil = 0;
let editorBoulderMapView = null;

const EDITOR_TOOL_ICONS = {
  line: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.4 16.2 7.8 8.4l4.1 3.7 4.7-8.3"/></svg>`,
  start: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true"><circle cx="10" cy="10" r="6.4"/><circle cx="10" cy="10" r="2.15" fill="currentColor" stroke="none"/></svg>`,
  restricted: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true"><circle cx="10" cy="10" r="6.4"/><path d="M5.6 14.4 14.4 5.6"/></svg>`,
  "restricted-line": `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-dasharray="3 2.4" aria-hidden="true"><path d="M3.5 14.6 16.5 5.4"/></svg>`,
  delete: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.6 7.4h10.8M8.2 7.4V5.7a1 1 0 0 1 1-1h1.6a1 1 0 0 1 1 1v1.7M7.4 7.4l.6 8.2h4l.6-8.2"/></svg>`,
  undo: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.8 8.8H3.4A6.4 6.4 0 1 0 4.6 6.4"/><path d="M4.8 8.8 2.6 6.2M4.8 8.8l2-2.7"/></svg>`,
  plus: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" aria-hidden="true"><path d="M10 4.6v10.8M4.6 10h10.8"/></svg>`,
  clear: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" aria-hidden="true"><path d="m6.2 6.2 7.6 7.6M13.8 6.2l-7.6 7.6"/></svg>`,
  drag: `<svg viewBox="0 0 12 20" fill="currentColor" aria-hidden="true"><circle cx="3.4" cy="4" r="1.25"/><circle cx="8.6" cy="4" r="1.25"/><circle cx="3.4" cy="10" r="1.25"/><circle cx="8.6" cy="10" r="1.25"/><circle cx="3.4" cy="16" r="1.25"/><circle cx="8.6" cy="16" r="1.25"/></svg>`
};

const app = document.querySelector("#editorApp");
let editorBoulderMapInstance = null;
let editorBoulderMarkers = new Map();
const GRADE_OPTIONS = ["", "ungraded", "10級", "9級", "8級", "7級", "6級", "5級", "4級", "3級", "2級", "1級", "1段", "1段+", "2段", "2段+", "3段", "4段-", "4段", "5段"];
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

function clonePoint(point) {
  const hold = normalizeStartHold(point);
  if (hold) return serializeStartHold(hold);
  if (Array.isArray(point) && point.length >= 2) return [Number(point[0]), Number(point[1])];
  return null;
}

function clonePointList(points) {
  return (points ?? []).map(clonePoint).filter(Boolean);
}

function cloneLineList(lines) {
  return (lines ?? []).map((line) => clonePointList(line)).filter((line) => line.length > 0);
}

function geometryEqual(left, right) {
  return JSON.stringify(left ?? []) === JSON.stringify(right ?? []);
}

function hydrateDraftFromProblem(problem) {
  editorState.draftPoints = clonePointList(problem?.line);
  editorState.draftStartHolds = clonePointList(problem?.startHolds);
  editorState.draftRestrictedHolds = clonePointList(problem?.restrictedHolds);
  editorState.draftRestrictedLines = cloneLineList(problem?.restrictedLines);
  editorState.selectedStartHoldIndex = null;
  lastRestrictedLineClick = null;
  editorState.restrictionNote = problem?.restrictionNote ?? "";
  editorState.draftHydratedProblemId = problem?.id ?? null;
  const origin = startHoldLineOrigin();
  const first = editorState.draftPoints[0];
  lastSeededLineOrigin = origin && first && Math.hypot(first[0] - origin[0], first[1] - origin[1]) <= VERTEX_HIT_DISTANCE
    ? origin
    : null;
}

function ensureDraftHydrated() {
  const problem = selectedProblem();
  if (!problem || !problemIsEditableOnPhoto(problem)) {
    if (editorState.draftHydratedProblemId) resetDraft();
    return;
  }
  if (editorState.draftHydratedProblemId === problem.id) return;
  hydrateDraftFromProblem(problem);
}

function pointFromStageEvent(event, stage) {
  const rect = stage.getBoundingClientRect();
  const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
  const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function currentToolPointCount() {
  if (editorState.draftMode === "start") return editorState.draftStartHolds.length;
  if (editorState.draftMode === "restricted") return editorState.draftRestrictedHolds.length;
  if (editorState.draftMode === "restricted-line") return draftRestrictedLinePointCount();
  if (editorState.draftMode === "delete") return draftPointCount();
  return editorState.draftPoints.length;
}

function editorModeHelp() {
  if (!editorState.editing) {
    return "Line kept on this photo. Choose a tool to edit again.";
  }
  const lineCount = editorState.draftPoints.length;
  if (editorState.draftMode === "start") {
    return editorState.draftStartHolds.length
      ? "Drag a start to move it, or click the rock to add another. Resize matched starts with the handle."
      : "Click the rock to place a start hold. Drag to move it, then optionally expand it into a matched area.";
  }
  if (editorState.draftMode === "restricted") {
    return "Click to mark an off-limits hold. Drag to move, or switch to Erase to remove.";
  }
  if (editorState.draftMode === "restricted-line") {
    return "Click along an off-limits section. Double-click or tap + to start another disconnected section.";
  }
  if (editorState.draftMode === "delete") {
    return "Click any point to remove it. Switch back to Line to keep drawing from the last remaining point.";
  }
  if (lineCount) {
    return `Click to extend · drag to move · click a segment to insert · ${lineCount} pts`;
  }
  if (editorState.draftStartHolds.length > 1) {
    return "Click the rock to extend the line from between the start holds.";
  }
  if (editorState.draftStartHolds.length === 1) {
    return "Click the rock to extend the line from the start hold.";
  }
  return "Click from the start toward the topout to draw the line.";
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

function problemIsEditableOnPhoto(problem, photo = editorState.photo) {
  if (!problem || !photo) return false;
  if (!problem.photoId) return true;
  return problem.photoId === photo.id;
}

function problemMatchesQuery(problem, query = editorState.problemQuery) {
  const needle = String(query ?? "").trim().toLowerCase();
  if (!needle) return true;
  return [problem?.nameJa, problem?.nameEn, problem?.grade, problem?.gradeRaw, problem?.style, problem?.id]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .includes(needle);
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
    sourceFile: `boulders/${id}.json`,
    guideLetter: nextGuideLetter(),
    nameJa: "新しい岩",
    nameEn: "New Boulder",
    map: { x: 50, y: 50 },
    problems: [],
    photos: []
  };

  editorState.area.boulders ??= [];
  editorState.area.boulders.push(boulder);
  markBoulderDirty(boulder);
  editorState.boulder = boulder;
  editorState.photo = null;
  editorState.selectedProblemId = null;
  editorState.drawing = false;
  editorBoulderMapView = null;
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

function restrictedLineGroupAt(_problem, groupIndex) {
  if (!Number.isInteger(groupIndex) || groupIndex < 0) return undefined;
  return editorState.draftRestrictedLines[groupIndex];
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
  if (editorState.draftHydratedProblemId === problem?.id) return draftPoints;
  return Array.isArray(problem?.[field]) ? problem[field] : [];
}

function getPointGroup(kind, groupIndex) {
  if (kind === "line") return editorState.draftPoints;
  if (kind === "start") return editorState.draftStartHolds;
  if (kind === "restricted") return editorState.draftRestrictedHolds;
  if (kind === "restricted-line") return editorState.draftRestrictedLines[groupIndex];
  return null;
}

function setPointAt(kind, index, point, groupIndex) {
  const group = getPointGroup(kind, groupIndex);
  if (!group || !Number.isInteger(index) || !group[index]) return;
  if (kind === "start") {
    const existing = normalizeStartHold(group[index]);
    group[index] = serializeStartHold({
      x: point[0],
      y: point[1],
      r: existing?.r ?? 0
    });
    return;
  }
  if (kind === "line" && index === 0) lastSeededLineOrigin = null;
  group[index] = point;
}

function pruneRestrictedLines() {
  editorState.draftRestrictedLines = editorState.draftRestrictedLines.filter((line, index, lines) => {
    if (line.length > 1) return true;
    return line.length === 1 && index === lines.length - 1 && editorState.draftMode === "restricted-line";
  });
}

function deleteDraftPoint(kind, index, groupIndex) {
  const group = getPointGroup(kind, groupIndex);
  if (!group || !Number.isInteger(index) || index < 0 || index >= group.length) return false;
  group.splice(index, 1);
  if (kind === "start") {
    editorState.selectedStartHoldIndex = editorState.draftStartHolds.length
      ? Math.min(index, editorState.draftStartHolds.length - 1)
      : null;
    ensureLineStartsFromHolds();
  }
  pruneRestrictedLines();
  return true;
}

function nearestVertexIndex(point, points, maxDistance = VERTEX_HIT_DISTANCE) {
  let nearest = null;
  (points ?? []).forEach((candidate, index) => {
    const candidatePoint = startHoldPoint(candidate) ?? candidate;
    if (!Array.isArray(candidatePoint) || candidatePoint.length < 2) return;
    const distance = Math.hypot(candidatePoint[0] - point[0], candidatePoint[1] - point[1]);
    if (distance <= maxDistance && (!nearest || distance < nearest.distance)) nearest = { index, distance };
  });
  return nearest?.index ?? null;
}

function closestPointOnSegment(point, start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) {
    return { point: [...start], t: 0, distance: Math.hypot(point[0] - start[0], point[1] - start[1]) };
  }
  const t = Math.max(0, Math.min(1, ((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / lengthSquared));
  const x = start[0] + t * dx;
  const y = start[1] + t * dy;
  return { point: [x, y], t, distance: Math.hypot(point[0] - x, point[1] - y) };
}

function startHoldLineOrigin() {
  const holds = editorState.draftStartHolds.map((hold) => normalizeStartHold(hold)).filter(Boolean);
  if (holds.length === 0) return null;
  const x = holds.reduce((sum, hold) => sum + hold.x, 0) / holds.length;
  const y = holds.reduce((sum, hold) => sum + hold.y, 0) / holds.length;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function pointsNear(left, right, distance = VERTEX_HIT_DISTANCE) {
  return Boolean(left && right && Math.hypot(left[0] - right[0], left[1] - right[1]) <= distance);
}

function ensureLineStartsFromHolds() {
  const origin = startHoldLineOrigin();
  if (!origin) return false;

  const line = editorState.draftPoints;
  if (line.length === 0) {
    line.push([...origin]);
    lastSeededLineOrigin = origin;
    return true;
  }

  const first = line[0];
  const matchesSeed = pointsNear(first, lastSeededLineOrigin, 0.6);
  const matchesOrigin = pointsNear(first, origin);
  const matchesAHold = editorState.draftStartHolds.some((hold) => {
    const normalized = normalizeStartHold(hold);
    return normalized && pointsNear(first, [normalized.x, normalized.y]);
  });

  if (line.length === 1 || matchesSeed || matchesOrigin || matchesAHold) {
    line[0] = [...origin];
    lastSeededLineOrigin = origin;
    return true;
  }

  return false;
}

function insertOrAppendLinePoint(point) {
  const line = editorState.draftPoints;
  ensureLineStartsFromHolds();
  if (line.length === 0) {
    line.push(point);
    return "append";
  }
  if (nearestVertexIndex(point, line, VERTEX_HIT_DISTANCE) !== null) return "vertex";

  let best = null;
  for (let index = 0; index < line.length - 1; index += 1) {
    const hit = closestPointOnSegment(point, line[index], line[index + 1]);
    if (!best || hit.distance < best.distance) best = { ...hit, index };
  }
  if (best && best.distance <= LINE_INSERT_DISTANCE && best.t > 0.08 && best.t < 0.92) {
    line.splice(best.index + 1, 0, [Number(best.point[0].toFixed(1)), Number(best.point[1].toFixed(1))]);
    return "insert";
  }

  line.push(point);
  return "append";
}

function removeNearestPoint(point) {
  const problem = selectedProblem();
  if (!problem) return false;

  const pointGroups = [
    editablePoints(problem, "line", editorState.draftPoints),
    editablePoints(problem, "startHolds", editorState.draftStartHolds),
    editablePoints(problem, "restrictedHolds", editorState.draftRestrictedHolds),
    ...editorState.draftRestrictedLines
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

function problemForBoulderJson(problem, boulder = editorState.boulder) {
  if (!problem) return null;
  const fallbackPhotoId = boulder?.id === editorState.boulder?.id
    ? (editorState.photo?.id ?? "")
    : "";
  const sourceProblem = {
    ...problem,
    photoId: problem.photoId ?? fallbackPhotoId,
    line: problem.line ?? []
  };

  if (!sourceProblem.firstAscensionist) delete sourceProblem.firstAscensionist;
  return sourceProblem;
}

function markBoulderDirty(boulder = editorState.boulder) {
  if (!boulder?.id) return;
  const wasMultiple = editorState.dirtyBoulderIds.size > 1;
  editorState.dirtyBoulderIds.add(boulder.id);
  if (!wasMultiple && editorState.dirtyBoulderIds.size > 1) {
    editorState.jsonScope = "updated";
  }
  if (boulder.id !== editorState.boulder?.id) {
    editorState.jsonScope = "updated";
  }
}

function dirtyBoulders() {
  return (editorState.area?.boulders ?? []).filter((boulder) => editorState.dirtyBoulderIds.has(boulder.id));
}

function boulderLabel(boulder) {
  if (!boulder) return "";
  return boulder.guideLetter ? `${boulder.guideLetter}. ${boulder.nameJa}` : (boulder.nameJa ?? boulder.id);
}

function boulderSourcePath(boulder) {
  if (!boulder || !editorState.area) return "";
  const relative = boulder.sourceFile || `boulders/${boulder.id}.json`;
  return `content/areas/${editorState.area.id}/${relative}`;
}

function serializeBoulder(boulder) {
  if (!boulder) return null;
  const isSelected = boulder.id === editorState.boulder?.id;
  const problem = isSelected ? selectedProblem() : null;
  const problems = (boulder.problems ?? []).map((item) => {
    const sourceProblem = problemForBoulderJson(item, boulder);
    if (!problem || item.id !== problem.id) return sourceProblem;

    if (editorState.draftHydratedProblemId !== problem.id) return sourceProblem;

    return {
      ...sourceProblem,
      line: editorState.draftPoints.map((point) => [...point]),
      startHolds: editorState.draftStartHolds.map((hold) => serializeStartHold(hold)).filter(Boolean),
      restrictedHolds: editorState.draftRestrictedHolds.map((point) => [...point]),
      restrictedLines: completeDraftRestrictedLines(),
      restrictionNote: editorState.restrictionNote
    };
  });

  const {
    sourceFile: _sourceFile,
    photos: _photos,
    problems: _problems,
    ...rest
  } = boulder;

  return {
    ...rest,
    photos: (boulder.photos ?? []).map(photoForBoulderJson),
    problems
  };
}

function updatedBouldersPayload() {
  return {
    areaId: editorState.area?.id ?? "",
    updates: dirtyBoulders().map((boulder) => ({
      path: boulderSourcePath(boulder),
      boulder: serializeBoulder(boulder)
    }))
  };
}

function exportJsonText() {
  if (editorState.jsonScope === "updated") {
    return JSON.stringify(updatedBouldersPayload(), null, 2);
  }
  return JSON.stringify(serializeBoulder(editorState.boulder), null, 2);
}

function dirtyChipLabel() {
  const dirty = editorState.dirtyBoulderIds.size;
  if (dirty > 0) return `${dirty} updated`;
  return String(editorState.area?.boulders?.length ?? 0);
}

function boulderMarkerClass(boulder) {
  const isActive = boulder.id === editorState.boulder?.id;
  const isDirty = editorState.dirtyBoulderIds.has(boulder.id);
  return `boulder-map-marker${isActive ? " active" : ""}${isDirty ? " dirty" : ""}`;
}

function boulderMarkerIcon(boulder) {
  return window.L.divIcon({
    className: boulderMarkerClass(boulder),
    html: `<span>${escapeHtml(boulder.guideLetter ?? "")}</span><strong>${escapeHtml(boulder.nameJa)}</strong>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });
}

function setBoulderMarkerAppearance(boulder) {
  const marker = editorBoulderMarkers.get(boulder?.id);
  if (!marker || !window.L) return;
  marker.setIcon(boulderMarkerIcon(boulder));
}

function refreshDirtyIndicators() {
  const chip = app.querySelector("#editorDirtyChip");
  if (chip) chip.textContent = dirtyChipLabel();

  (editorState.area?.boulders ?? []).forEach((boulder) => {
    setBoulderMarkerAppearance(boulder);
    const pin = app.querySelector(`.editor-boulder-pin[data-boulder-id="${CSS.escape(boulder.id)}"]`);
    pin?.classList.toggle("dirty", editorState.dirtyBoulderIds.has(boulder.id));
    pin?.classList.toggle("active", boulder.id === editorState.boulder?.id);
  });
}

function refreshExportPanel() {
  const panel = app.querySelector("#editorExportPanel");
  if (panel) panel.innerHTML = renderExportPanelInner();
  refreshDirtyIndicators();
}

function renderExportPanelInner() {
  const dirty = dirtyBoulders();
  const updatedScope = editorState.jsonScope === "updated";
  const copyDisabled = updatedScope && dirty.length === 0;
  const copyLabel = updatedScope
    ? (dirty.length === 1 ? "Copy 1 updated boulder" : `Copy ${dirty.length} updated boulders`)
    : "Copy boulder JSON";

  return `
    <div class="editor-json-scope" role="tablist" aria-label="JSON export">
      <button type="button" class="${updatedScope ? "" : "active"}" data-json-scope="current" aria-selected="${updatedScope ? "false" : "true"}">This boulder</button>
      <button type="button" class="${updatedScope ? "active" : ""}" data-json-scope="updated" aria-selected="${updatedScope ? "true" : "false"}">Updated (${dirty.length})</button>
    </div>
    ${updatedScope ? `
      <ul class="editor-updated-list">
        ${dirty.map((boulder) => `
          <li class="${boulder.id === editorState.boulder?.id ? "active" : ""}">
            <button type="button" class="editor-updated-select" data-select-updated="${escapeHtml(boulder.id)}">
              <strong>${escapeHtml(boulderLabel(boulder))}</strong>
              <span>${escapeHtml(boulderSourcePath(boulder))}</span>
            </button>
            <button type="button" class="secondary-action editor-copy-one" data-copy-boulder="${escapeHtml(boulder.id)}">Copy</button>
          </li>
        `).join("") || `<li class="editor-updated-empty">Edit boulders or drag pins to collect updates for a pull request.</li>`}
      </ul>
    ` : ""}
    <label class="json-label" for="lineJson">${updatedScope ? "Updated boulder JSON" : "Boulder JSON"}</label>
    <textarea id="lineJson" readonly class="${updatedScope && dirty.length > 1 ? "editor-json-multiple" : ""}">${escapeHtml(exportJsonText())}</textarea>
    <button class="secondary-action full-width" id="copyLineJson" ${copyDisabled ? "disabled" : ""}>${copyLabel}</button>
  `;
}

async function copyText(value, button) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const textarea = app.querySelector("#lineJson");
    if (!textarea) return;
    const previous = textarea.value;
    textarea.value = value;
    textarea.select();
    document.execCommand("copy");
    textarea.value = previous;
  }

  if (!button) return;
  const previousLabel = button.textContent;
  button.textContent = "Copied";
  window.setTimeout(() => {
    if (button.textContent === "Copied") button.textContent = previousLabel;
  }, 1500);
}

async function copyBoulderJson(boulderId, button) {
  const boulder = editorState.area?.boulders?.find((item) => item.id === boulderId);
  if (!boulder) return;
  if (boulder.id === editorState.boulder?.id) commitDraftToSelectedProblem();
  await copyText(JSON.stringify(serializeBoulder(boulder), null, 2), button);
}

async function copyExportJson(button) {
  commitDraftToSelectedProblem();
  const textarea = app.querySelector("#lineJson");
  const value = exportJsonText();
  if (textarea) {
    textarea.value = value;
    textarea.select();
  }
  await copyText(value, button);
}

function markerPoint(point, className) {
  const hold = normalizeStartHold(point) ?? { x: point?.[0], y: point?.[1], r: 0 };
  const areaClass = hold.r > 0 ? " area" : "";
  return `<span class="topo-marker ${className}${areaClass}" style="left:${hold.x}%;top:${hold.y}%;"></span>`;
}

function editorVertexMarker(point, kind, index, { groupIndex = "", extraClass = "" } = {}) {
  const hold = normalizeStartHold(point) ?? { x: point?.[0], y: point?.[1] };
  const erase = editorState.draftMode === "delete" ? "is-erase" : "";
  return `<button class="editor-vertex ${kind}-point ${erase} ${extraClass}" type="button" data-point-kind="${kind}" data-point-index="${index}" data-point-group="${groupIndex}" style="left:${hold.x}%;top:${hold.y}%;" aria-label="${kind} point ${index + 1}"></button>`;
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
    <details class="editor-map-card" id="editorMapDetails" ${editorState.areaBouldersOpen ? "open" : ""}>
      <summary class="editor-map-header">
        <div>
          <p class="eyebrow">Area boulders</p>
          <strong>${escapeHtml(boulderLabel(selected))}</strong>
        </div>
        <span class="chip" id="editorDirtyChip">${escapeHtml(dirtyChipLabel())}</span>
      </summary>
      <p class="summary editor-map-hint">Drag any pin to set GPS. Updates stay available to copy together or one at a time.</p>
      <div class="local-map real-map editor-boulder-map" id="editorBoulderMap" aria-label="Editable boulder GPS map">
        <div class="map-fallback" aria-hidden="true">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path class="map-river wide" d="M8 68 C25 58 42 62 58 51 C70 43 82 40 94 34"></path>
            <path class="map-trail" d="M16 80 C24 68 38 62 51 55 C62 49 73 39 84 25"></path>
          </svg>
          ${boulders.map((boulder) => `
            <button
              class="boulder-pin editor-boulder-pin ${boulder.id === selected.id ? "active" : ""} ${editorState.dirtyBoulderIds.has(boulder.id) ? "dirty" : ""}"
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
    </details>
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
  editorState.draftHydratedProblemId = null;
  lastSeededLineOrigin = null;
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

function distanceToSegment(point, start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) return Math.hypot(point[0] - start[0], point[1] - start[1]);
  const t = Math.max(0, Math.min(1, ((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / lengthSquared));
  return Math.hypot(point[0] - (start[0] + t * dx), point[1] - (start[1] + t * dy));
}

function distanceToProblemLine(point, line = []) {
  if (line.length === 0) return Number.POSITIVE_INFINITY;
  if (line.length === 1) return Math.hypot(point[0] - line[0][0], point[1] - line[0][1]);
  return line.slice(1).reduce((nearest, end, index) => (
    Math.min(nearest, distanceToSegment(point, line[index], end))
  ), Number.POSITIVE_INFINITY);
}

function selectEditorProblemFromPhoto(event, point) {
  const photoProblems = (editorState.boulder?.problems ?? []).filter((problem) => (
    problem.photoId === editorState.photo?.id && problem.line?.length
  ));
  const clickedId = event.target.closest?.(".topo-line, .topo-number")?.dataset?.problemId ?? null;
  const nearest = photoProblems
    .map((problem) => ({ problem, distance: distanceToProblemLine(point, problem.line) }))
    .sort((a, b) => a.distance - b.distance)[0];
  const problemId = clickedId || ((nearest && nearest.distance <= 7) ? nearest.problem.id : null);
  if (!problemId) return false;
  if (problemId === editorState.selectedProblemId) return true;

  commitDraftToSelectedProblem();
  editorState.selectedProblemId = problemId;
  resetDraft();
  renderEditor();
  return true;
}

function scrollEditorProblemIntoView(problemId = editorState.selectedProblemId) {
  if (!problemId) return;
  const list = app.querySelector(".topo-problems");
  const row = list?.querySelector(`.problem-select[data-problem-id="${CSS.escape(problemId)}"]`);
  row?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function activateStartHold(index) {
  ensureDraftStartHolds();
  if (!Number.isInteger(index) || !editorState.draftStartHolds[index]) return false;
  editorState.draftMode = "start";
  editorState.drawing = true;
  editorState.selectedStartHoldIndex = index;
  return true;
}

function selectedDraftStartHold() {
  const holds = editorState.draftStartHolds;
  if (!holds.length) return null;
  let index = editorState.selectedStartHoldIndex;
  if (!Number.isInteger(index) && editorState.draftMode === "start") index = holds.length - 1;
  if (!Number.isInteger(index) || !holds[index]) return null;
  return { hold: holds[index], index };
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

function renderStartAreaCircles(holds, { active = false, selectedIndex = null } = {}) {
  return holds.map((hold, index) => {
    const normalized = normalizeStartHold(hold);
    if (!normalized || !(normalized.r > 0)) return "";
    const selected = selectedIndex === index;
    return `
      <g class="topo-start-area ${active ? "active" : ""} ${selected ? "selected" : ""}" data-start-index="${index}">
        <circle cx="${normalized.x}" cy="${normalized.y}" r="${normalized.r}"></circle>
      </g>
    `;
  }).join("");
}

function renderStartRadiusHandle(hold, index) {
  const normalized = normalizeStartHold(hold);
  if (!normalized || !(normalized.r > 0)) return "";
  const radius = normalized.r;
  return `
    <button class="topo-start-radius-handle" type="button" data-start-index="${index}" style="left:${normalized.x + radius}%;top:${normalized.y}%;" title="Drag to resize matched start" aria-label="Resize matched start area"></button>
  `;
}

function commitDraftToSelectedProblem() {
  const problem = selectedProblem();
  if (!problem || editorState.draftHydratedProblemId !== problem.id) return;

  if (problem.photoId && editorState.photo?.id && problem.photoId !== editorState.photo.id) return;

  const nextLine = editorState.draftPoints.map((point) => [...point]);
  const nextStarts = editorState.draftStartHolds.map((hold) => serializeStartHold(hold)).filter(Boolean);
  const nextRestricted = editorState.draftRestrictedHolds.map((point) => [...point]);
  const nextRestrictedLines = completeDraftRestrictedLines();
  let changed = false;

  if (!geometryEqual(problem.line, nextLine)) {
    problem.line = nextLine;
    changed = true;
  }
  if (!problem.photoId && editorState.photo?.id && (nextLine.length > 0 || nextStarts.length > 0)) {
    problem.photoId = editorState.photo.id;
    changed = true;
  }
  if (!geometryEqual(problem.startHolds, nextStarts)) {
    problem.startHolds = nextStarts;
    changed = true;
  }
  if (!geometryEqual(problem.restrictedHolds, nextRestricted)) {
    problem.restrictedHolds = nextRestricted;
    changed = true;
  }
  if (!geometryEqual(problem.restrictedLines, nextRestrictedLines)) {
    problem.restrictedLines = nextRestrictedLines;
    changed = true;
  }
  if ((problem.restrictionNote ?? "") !== editorState.restrictionNote) {
    problem.restrictionNote = editorState.restrictionNote;
    changed = true;
  }
  if (changed) markBoulderDirty();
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
  markBoulderDirty();
  resetDraft();
  renderEditor();
  hydratePhotoDimensions(photo);
}

function renderToolButton(mode, label, title, enabled) {
  return `
    <button class="editor-tool-button ${editorState.draftMode === mode ? "active" : ""}" data-draft-mode="${mode}" title="${title}" aria-label="${title}" ${enabled ? "" : "disabled"}>
      ${EDITOR_TOOL_ICONS[mode]}
      <small>${label}</small>
    </button>
  `;
}

function renderEditorCanvasTools(activeProblem) {
  const enabled = Boolean(activeProblem);
  const editingStarts = editorState.draftMode === "start";
  const selectedStart = selectedDraftStartHold();
  const selectedStartRadius = selectedStart ? (normalizeStartHold(selectedStart.hold)?.r ?? 0) : 0;
  const toolCount = currentToolPointCount();
  const showStartInspector = enabled && Boolean(selectedStart);
  const showRestrictionInspector = enabled && (editorState.draftMode === "restricted" || editorState.draftMode === "restricted-line");
  const clearLabel = editorState.draftMode === "start"
    ? "Clear starts"
    : editorState.draftMode === "restricted"
      ? "Clear off-limits holds"
      : editorState.draftMode === "restricted-line"
        ? "Clear boundaries"
        : "Clear line";

  return `
    <div class="editor-canvas-tools ${showStartInspector || showRestrictionInspector ? "has-inspector" : ""} ${editorState.canvasToolsPosition ? "is-moved" : ""}" id="editorCanvasTools">
      ${showStartInspector ? `
        <div class="editor-inspector editor-start-inspector">
          <strong>${selectedStart ? `S${selectedStart.index + 1}` : "Start"}</strong>
          <div class="editor-start-kind" role="tablist" aria-label="Start hold type">
            <button class="${selectedStart && selectedStartRadius === 0 ? "active" : ""}" id="makePointStart" type="button" ${selectedStart ? "" : "disabled"}>Point</button>
            <button class="${selectedStart && selectedStartRadius > 0 ? "active" : ""}" id="makeMatchedStart" type="button" ${selectedStart ? "" : "disabled"}>Area</button>
          </div>
          ${selectedStart && selectedStartRadius > 0 ? `
            <label class="editor-start-radius-mini" for="startHoldRadius">
              <input id="startHoldRadius" type="range" min="0.5" max="${MAX_START_AREA_RADIUS}" step="0.5" value="${selectedStartRadius}">
              <span>${selectedStartRadius.toFixed(1)}</span>
            </label>
          ` : `<input class="visually-hidden" id="startHoldRadius" type="range" min="0" max="${MAX_START_AREA_RADIUS}" step="0.5" value="${selectedStartRadius}" ${selectedStart ? "" : "disabled"}>`}
          <button class="editor-inspector-action" id="removeStartHold" type="button" ${selectedStart ? "" : "disabled"} aria-label="Remove start hold">Remove</button>
        </div>
      ` : ""}
      ${showRestrictionInspector ? `
        <div class="editor-inspector">
          <label class="editor-inspector-label" for="restrictionNote">Off-limits note</label>
          <textarea id="restrictionNote" rows="2" placeholder="Optional note about restricted holds or sections">${escapeHtml(editorState.restrictionNote)}</textarea>
        </div>
      ` : ""}
      <p class="editor-mode-hint">${editorModeHelp()}</p>
      <div class="editor-canvas-toolbar" role="toolbar" aria-label="Topo drawing tools">
        <button class="editor-tools-drag" id="editorToolsDrag" type="button" title="Drag to move tools. Double-click to reset." aria-label="Move drawing tools">
          ${EDITOR_TOOL_ICONS.drag}
        </button>
        <div class="editor-tool-group">
          ${renderToolButton("line", "Line", "Draw or edit the problem line", enabled)}
          ${renderToolButton("start", "Start", "Place or edit start holds", enabled)}
          ${renderToolButton("restricted", "Off", "Mark off-limits holds", enabled)}
          ${renderToolButton("restricted-line", "Bound", "Draw off-limits sections", enabled)}
          ${renderToolButton("delete", "Erase", "Delete points", enabled)}
        </div>
        ${editorState.draftMode === "restricted-line" ? `
          <button class="editor-tool-button icon-only" id="newRestrictedSection" title="Start a new disconnected off-limits section" aria-label="Start a new disconnected off-limits section" ${(editorState.draftRestrictedLines.at(-1)?.length ?? 0) < 2 ? "disabled" : ""}>
            ${EDITOR_TOOL_ICONS.plus}
          </button>
        ` : ""}
        <span class="editor-tool-divider" aria-hidden="true"></span>
        <div class="editor-tool-group compact">
          <button class="editor-tool-button icon-only" id="undoPoint" title="Undo last point" aria-label="Undo last point" ${!enabled || toolCount === 0 ? "disabled" : ""}>
            ${EDITOR_TOOL_ICONS.undo}
          </button>
          <button class="editor-tool-button icon-only" id="clearDraft" title="${clearLabel}" aria-label="${clearLabel}" ${!enabled || toolCount === 0 ? "disabled" : ""}>
            ${EDITOR_TOOL_ICONS.clear}
          </button>
          <button class="editor-tool-button editor-done-button" id="finishEditing" type="button" title="Finish this line and keep it on the photo" ${!enabled || !editorState.editing ? "disabled" : ""}>Done</button>
        </div>
      </div>
    </div>
  `;
}

function renderEditor() {
  if (!editorState.area || !editorState.boulder) {
    app.innerHTML = `<section class="detail-panel"><h2>Editor target not found</h2><p class="summary">Return to an area and open the editor from a boulder photo.</p></section>`;
    return;
  }

  const allProblems = editorState.boulder.problems ?? [];
  const problemsOnThisPhoto = editorState.photo
    ? allProblems.filter((problem) => problem.photoId === editorState.photo.id)
    : [];
  editorState.selectedProblemId ??= problemsOnThisPhoto[0]?.id ?? null;
  ensureDraftHydrated();
  const activeProblem = allProblems.find((problem) => problem.id === editorState.selectedProblemId) ?? null;
  const photoActiveProblem = problemIsEditableOnPhoto(activeProblem) ? activeProblem : null;
  const photoProblems = editorState.photo
    ? allProblems.filter((problem) => (
        problem.photoId === editorState.photo.id
        || (photoActiveProblem && problem.id === photoActiveProblem.id)
      ))
    : [];
  editorState.drawing = Boolean(photoActiveProblem) && editorState.editing;
  const editingStarts = editorState.draftMode === "start";
  const selectedStart = selectedDraftStartHold();
  const editableLinePoints = photoActiveProblem ? editorState.draftPoints : [];
  const editableRestrictedPoints = photoActiveProblem ? editorState.draftRestrictedHolds : [];
  const editableRestrictedLines = photoActiveProblem ? editorState.draftRestrictedLines : [];
  if (!editorState.restrictionNote) editorState.restrictionNote = activeProblem?.restrictionNote ?? "";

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
            <div class="topo-stage ${editorState.drawing ? "drawing" : ""} mode-${editorState.draftMode}" id="topoStage"${topoPhotoFrameStyle(editorState.photo)}>
              <img src="${escapeHtml(selectedPhotoPreviewSrc())}" alt="${editorState.boulder.nameJa} topo photo" decoding="async" fetchpriority="high">
              <svg class="topo-overlay" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="Boulder problem lines">
                ${photoProblems.map((problem) => {
                  const isActive = problem.id === editorState.selectedProblemId;
                  const line = isActive ? editorState.draftPoints : problem.line;
                  const starts = isActive ? editorState.draftStartHolds : (problem.startHolds?.length > 0 ? problem.startHolds : []);
                  return `
                    ${renderStartAreaCircles(starts, {
                      active: isActive,
                      selectedIndex: isActive ? selectedStart?.index ?? null : null
                    })}
                    <g class="topo-line ${isActive ? "active" : ""}" data-problem-id="${problem.id}">
                      <polyline points="${pointsAttribute(line)}"></polyline>
                    </g>
                  `;
                }).join("")}
                ${editableRestrictedLines.map((line, index) => {
                  if (!line.length) return "";
                  const last = line[line.length - 1];
                  const isCurrent = index === editableRestrictedLines.length - 1 && editorState.draftMode === "restricted-line";
                  return `
                    <g class="topo-restricted-line ${isCurrent ? "draft" : ""}">
                      ${line.length > 1 ? `<polyline points="${pointsAttribute(line)}"></polyline>` : ""}
                      ${isCurrent || line.length === 1 ? `<circle cx="${last[0]}" cy="${last[1]}" r="1.15"></circle>` : ""}
                    </g>
                  `;
                }).join("")}
              </svg>
              <div class="topo-marker-layer" aria-hidden="true">
                ${photoProblems.flatMap((problem) => {
                  const isActive = problem.id === editorState.selectedProblemId;
                  const starts = isActive
                    ? []
                    : (problem.startHolds?.length > 0 ? problem.startHolds : (problem.line?.[0] ? [problem.line[0]] : []));
                  const end = (isActive ? editorState.draftPoints : problem.line)?.at(-1);
                  const index = allProblems.findIndex((item) => item.id === problem.id);
                  return [
                    ...starts.map((point) => markerPoint(point, `start ${isActive ? "active" : ""}`)),
                    end ? `<span class="topo-number ${isActive ? "active" : ""}" data-problem-id="${problem.id}" style="left:${end[0]}%;top:${Math.max(4, end[1] - 3)}%;">${index + 1}</span>` : ""
                  ].join("");
                }).join("")}
                ${editorState.draftStartHolds.map((point, index) => `
                  <button class="topo-marker start active ${normalizeStartHold(point)?.r > 0 ? "area" : ""} ${selectedStart?.index === index ? "selected" : ""} ${editorState.draftMode === "delete" ? "is-erase" : ""}" type="button" data-point-kind="start" data-point-index="${index}" data-start-index="${index}" style="left:${normalizeStartHold(point)?.x}%;top:${normalizeStartHold(point)?.y}%;">
                    ${editorState.draftStartHolds.length > 1 ? `<i>${index + 1}</i>` : ""}
                  </button>
                `).join("")}
                ${!editorState.draftStartHolds.length && editorState.draftPoints[0] ? `
                  <button class="topo-marker start implied" type="button" data-seed-start="true" style="left:${editorState.draftPoints[0][0]}%;top:${editorState.draftPoints[0][1]}%;" title="Set start hold" aria-label="Set start hold from the first line point"></button>
                ` : ""}
                ${editingStarts && selectedStart ? renderStartRadiusHandle(selectedStart.hold, selectedStart.index) : ""}
                ${editableRestrictedPoints.map((point, index) => `
                  <button class="topo-marker restricted ${editorState.draftMode === "delete" ? "is-erase" : ""}" type="button" data-point-kind="restricted" data-point-index="${index}" style="left:${point[0]}%;top:${point[1]}%;" aria-label="Off-limits hold ${index + 1}"></button>
                `).join("")}
                ${photoActiveProblem ? [
                  ...editableLinePoints.map((point, index) => editorVertexMarker(point, "line", index, {
                    extraClass: [
                      index === 0 ? "is-origin" : "",
                      index === editableLinePoints.length - 1 ? "is-end" : ""
                    ].filter(Boolean).join(" ")
                  })),
                  ...editableRestrictedLines.flatMap((line, groupIndex) => line.map((point, index) => editorVertexMarker(point, "restricted-line", index, { groupIndex })))
                ].join("") : ""}
              </div>
              ${renderEditorCanvasTools(photoActiveProblem)}
            </div>
          ` : renderPhotoUpload("photoUploadEmpty")}
          ${renderPhotoTabs()}
        </div>

        <div class="topo-sidebar">
          ${renderEditorBoulderMap()}
          <div class="editor-problem-column">
            <div class="editor-problem-browser">
              <label class="editor-problem-search">
                <span class="visually-hidden">Search problems</span>
                <input id="problemSearch" type="search" placeholder="Search problems" value="${escapeHtml(editorState.problemQuery)}" autocomplete="off">
                <span>${allProblems.filter((problem) => problemMatchesQuery(problem)).length}/${allProblems.length}</span>
              </label>
              <div class="problem-list topo-problems">
                ${allProblems.map((problem, index) => `
                  <button class="problem-row problem-select ${problem.id === editorState.selectedProblemId ? "active" : ""}" data-problem-id="${problem.id}" ${problemMatchesQuery(problem) ? "" : "hidden"}>
                    <div>
                      <strong>${index + 1}. ${problem.nameJa}</strong>
                      <p class="subtitle">${problem.nameEn} · ${problem.style}</p>
                    </div>
                    <span class="chip">${problem.grade}</span>
                  </button>
                `).join("") || `<div class="topo-empty small">No problems on this boulder yet.</div>`}
                <p class="editor-problem-empty" id="problemSearchEmpty" ${allProblems.length > 0 && !allProblems.some((problem) => problemMatchesQuery(problem)) ? "" : "hidden"}>No matching problems.</p>
              </div>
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
                <label class="json-label" for="restrictionNoteField">Off-limits note</label>
                <textarea id="restrictionNoteField" rows="2" placeholder="Optional note about restricted holds or sections">${escapeHtml(editorState.restrictionNote)}</textarea>
              </div>
            ` : ""}
            <div class="tool-row">
              <button class="secondary-action danger-action" id="deleteProblem" ${!activeProblem ? "disabled" : ""}>Delete problem</button>
            </div>
            <div id="editorExportPanel">
              ${renderExportPanelInner()}
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  `;

  bindEditorEvents();
  applyCanvasToolsPosition();
  if (editorState.areaBouldersOpen) initEditorBoulderMap();
  scrollEditorProblemIntoView();
}

function selectEditorBoulder(boulderId) {
  const nextBoulder = editorState.area?.boulders?.find((boulder) => boulder.id === boulderId);
  if (!nextBoulder || nextBoulder.id === editorState.boulder?.id) return;

  commitDraftToSelectedProblem();
  editorState.boulder = nextBoulder;
  editorState.photo = nextBoulder.photos?.find((photo) => photo.id === editorState.photo?.id) ?? nextBoulder.photos?.[0] ?? null;
  editorState.selectedProblemId = null;
  editorState.drawing = false;
  editorState.problemQuery = "";
  resetDraft();
  renderEditor();
}

function updateBoulderCoordinates(boulder, lat, lng) {
  if (!boulder) return;

  const coordinates = {
    lat: roundCoordinate(lat),
    lng: roundCoordinate(lng)
  };
  if (coordinates.lat === null || coordinates.lng === null) return;

  boulder.coordinates = coordinates;
  boulder.map = localMapFromCoordinates(editorState.area, coordinates);
  markBoulderDirty(boulder);

  editorBoulderMarkers.get(boulder.id)?.setLatLng([coordinates.lat, coordinates.lng]);

  if (boulder.id === editorState.boulder?.id) {
    const latInput = app.querySelector("#boulderLat");
    const lngInput = app.querySelector("#boulderLng");
    if (latInput) latInput.value = coordinates.lat;
    if (lngInput) lngInput.value = coordinates.lng;
  }

  refreshExportPanel();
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

    const marker = window.L.marker(latLng, {
      draggable: true,
      icon: boulderMarkerIcon(boulder),
      title: `${boulder.nameJa} / ${boulder.nameEn}`
    });

    marker.on("dragstart", () => {
      ignoreMapClickUntil = Date.now() + 400;
    });
    marker.on("click", () => {
      if (Date.now() < ignoreMapClickUntil) return;
      selectEditorBoulder(boulder.id);
    });
    marker.on("dragend", () => {
      ignoreMapClickUntil = Date.now() + 400;
      const position = marker.getLatLng();
      updateBoulderCoordinates(boulder, position.lat, position.lng);
    });
    marker.addTo(map);
    editorBoulderMarkers.set(boulder.id, marker);
  });

  map.on("click", (event) => {
    if (Date.now() < ignoreMapClickUntil) return;
    updateBoulderCoordinates(editorState.boulder, event.latlng.lat, event.latlng.lng);
  });

  if (editorBoulderMapView) {
    map.setView(editorBoulderMapView.center, editorBoulderMapView.zoom);
  } else if (bounds.length > 1) {
    map.fitBounds(bounds, { padding: [36, 36], maxZoom: 18 });
  } else if (bounds.length === 1) {
    map.setView(bounds[0], 17);
  } else if (editorState.area.coordinates) {
    map.setView([editorState.area.coordinates.lat, editorState.area.coordinates.lng], 16);
  }

  map.on("moveend", () => {
    const center = map.getCenter();
    editorBoulderMapView = { center: [center.lat, center.lng], zoom: map.getZoom() };
  });

  setTimeout(() => map.invalidateSize(), 0);
}

function refreshActiveGeometry() {
  const line = app.querySelector(".topo-line.active polyline");
  if (line) line.setAttribute("points", pointsAttribute(editorState.draftPoints));

  const restricted = app.querySelectorAll(".topo-restricted-line polyline");
  const lines = editorState.draftRestrictedLines.filter((item) => item.length > 1);
  restricted.forEach((polyline, index) => {
    if (lines[index]) polyline.setAttribute("points", pointsAttribute(lines[index]));
  });
}

function lineOriginFollowsStartHolds() {
  const origin = startHoldLineOrigin();
  const first = editorState.draftPoints[0];
  if (!origin || !first || !editorState.draftStartHolds.length) return false;
  if (pointsNear(first, origin, 0.6) || pointsNear(first, lastSeededLineOrigin, 0.6)) return true;
  return editorState.draftStartHolds.some((hold) => {
    const normalized = normalizeStartHold(hold);
    return normalized && pointsNear(first, [normalized.x, normalized.y]);
  });
}

function moveStartHoldsWithLineOrigin(snapshot, origin, point) {
  const dx = point[0] - origin[0];
  const dy = point[1] - origin[1];
  editorState.draftStartHolds = snapshot.map((hold) => serializeStartHold({
    x: hold.x + dx,
    y: hold.y + dy,
    r: hold.r
  })).filter(Boolean);
  ensureLineStartsFromHolds();
}

function syncStartHoldMarkers() {
  editorState.draftStartHolds.forEach((hold, index) => {
    const normalized = normalizeStartHold(hold);
    if (!normalized) return;
    const marker = app.querySelector(`.topo-marker.start[data-start-index="${index}"]`);
    if (marker) {
      marker.style.left = `${normalized.x}%`;
      marker.style.top = `${normalized.y}%`;
    }
    const area = app.querySelector(`.topo-start-area.active[data-start-index="${index}"] circle`);
    area?.setAttribute("cx", String(normalized.x));
    area?.setAttribute("cy", String(normalized.y));
    if (editorState.selectedStartHoldIndex === index) {
      const handle = app.querySelector(".topo-start-radius-handle");
      if (handle && normalized.r > 0) {
        handle.style.left = `${normalized.x + normalized.r}%`;
        handle.style.top = `${normalized.y}%`;
      }
    }
  });
}

function startVertexDrag(marker, event) {
  const stage = app.querySelector("#topoStage");
  if (!stage) return;

  const kind = marker.dataset.pointKind;
  const index = Number.parseInt(marker.dataset.pointIndex ?? "", 10);
  const groupIndex = Number.parseInt(marker.dataset.pointGroup ?? "", 10);
  if (!kind || !Number.isInteger(index)) return;

  if (editorState.draftMode === "delete") {
    deleteDraftPoint(kind, index, groupIndex);
    commitDraftToSelectedProblem();
    renderEditor();
    return;
  }

  if (kind === "start") {
    editorState.draftMode = "start";
    editorState.selectedStartHoldIndex = index;
  }

  const origin = pointFromStageEvent(event, stage);
  const lineOriginFollowsStarts = kind === "line" && index === 0 && lineOriginFollowsStartHolds();
  const startHoldSnapshot = lineOriginFollowsStarts
    ? editorState.draftStartHolds.map((hold) => normalizeStartHold(hold)).filter(Boolean)
    : [];
  const startOrigin = lineOriginFollowsStarts ? startHoldLineOrigin() : null;
  let dragged = false;

  const onMove = (moveEvent) => {
    const point = pointFromStageEvent(moveEvent, stage);
    if (!dragged && Math.hypot(point[0] - origin[0], point[1] - origin[1]) < 0.5) return;
    dragged = true;
    if (lineOriginFollowsStarts && startOrigin) {
      moveStartHoldsWithLineOrigin(startHoldSnapshot, startOrigin, point);
      const nextOrigin = startHoldLineOrigin() ?? point;
      marker.style.left = `${nextOrigin[0]}%`;
      marker.style.top = `${nextOrigin[1]}%`;
      syncStartHoldMarkers();
    } else {
      setPointAt(kind, index, point, groupIndex);
      marker.style.left = `${point[0]}%`;
      marker.style.top = `${point[1]}%`;
    }

    if (kind === "start") {
      const hold = normalizeStartHold(editorState.draftStartHolds[index]);
      const area = app.querySelector(`.topo-start-area.active[data-start-index="${index}"] circle`);
      area?.setAttribute("cx", String(point[0]));
      area?.setAttribute("cy", String(point[1]));
      const handle = app.querySelector(".topo-start-radius-handle");
      if (handle && editorState.selectedStartHoldIndex === index && hold) {
        const radius = hold.r > 0 ? hold.r : DEFAULT_START_AREA_RADIUS;
        handle.style.left = `${point[0] + radius}%`;
        handle.style.top = `${point[1]}%`;
      }
      ensureLineStartsFromHolds();
    }
    refreshActiveGeometry();
  };

  const stopDragging = () => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", stopDragging);
    if (dragged) {
      ignorePhotoClickUntil = Date.now() + 250;
      commitDraftToSelectedProblem();
    }
    if (dragged || kind === "start") renderEditor();
  };

  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", stopDragging);
}

function applyCanvasToolsPosition() {
  const tools = app.querySelector("#editorCanvasTools");
  const stage = app.querySelector("#topoStage");
  if (!tools || !stage) return;

  const pos = editorState.canvasToolsPosition;
  tools.classList.toggle("is-moved", Boolean(pos));
  if (!pos) {
    tools.style.left = "";
    tools.style.top = "";
    tools.style.right = "";
    tools.style.bottom = "";
    tools.style.transform = "";
    return;
  }

  const stageRect = stage.getBoundingClientRect();
  const width = tools.offsetWidth;
  const height = tools.offsetHeight;
  const left = Math.max(0, Math.min(Math.max(0, stageRect.width - width), (Number(pos.left) / 100) * stageRect.width));
  const top = Math.max(0, Math.min(Math.max(0, stageRect.height - height), (Number(pos.top) / 100) * stageRect.height));
  tools.style.left = `${left}px`;
  tools.style.top = `${top}px`;
  tools.style.right = "auto";
  tools.style.bottom = "auto";
  tools.style.transform = "none";
}

function bindCanvasToolsDrag() {
  const tools = app.querySelector("#editorCanvasTools");
  const stage = app.querySelector("#topoStage");
  const handle = app.querySelector("#editorToolsDrag");
  if (!tools || !stage || !handle) return;

  handle.addEventListener("pointerdown", (event) => {
    if (event.button) return;
    event.preventDefault();
    event.stopPropagation();

    const stageRect = stage.getBoundingClientRect();
    const toolsRect = tools.getBoundingClientRect();
    const offsetX = event.clientX - toolsRect.left;
    const offsetY = event.clientY - toolsRect.top;
    let dragged = false;
    tools.classList.add("is-dragging");

    const onMove = (moveEvent) => {
      const width = tools.offsetWidth;
      const height = tools.offsetHeight;
      const left = Math.max(0, Math.min(stageRect.width - width, moveEvent.clientX - stageRect.left - offsetX));
      const top = Math.max(0, Math.min(stageRect.height - height, moveEvent.clientY - stageRect.top - offsetY));
      if (!dragged && Math.hypot(moveEvent.clientX - event.clientX, moveEvent.clientY - event.clientY) < 3) return;
      dragged = true;
      tools.classList.add("is-moved");
      tools.style.left = `${left}px`;
      tools.style.top = `${top}px`;
      tools.style.right = "auto";
      tools.style.bottom = "auto";
      tools.style.transform = "none";
    };

    const stopDragging = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", stopDragging);
      tools.classList.remove("is-dragging");
      if (!dragged) return;
      const next = tools.getBoundingClientRect();
      const stageNow = stage.getBoundingClientRect();
      if (stageNow.width < 1 || stageNow.height < 1) return;
      editorState.canvasToolsPosition = {
        left: ((next.left - stageNow.left) / stageNow.width) * 100,
        top: ((next.top - stageNow.top) / stageNow.height) * 100
      };
      ignorePhotoClickUntil = Date.now() + 250;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", stopDragging);
  });

  handle.addEventListener("dblclick", (event) => {
    event.preventDefault();
    event.stopPropagation();
    editorState.canvasToolsPosition = null;
    applyCanvasToolsPosition();
  });
}

function bindEditorEvents() {
  const topoImage = app.querySelector("#topoStage img");
  if (topoImage) {
    if (topoImage.complete) syncSelectedPhotoDimensions(topoImage);
    else topoImage.addEventListener("load", () => syncSelectedPhotoDimensions(topoImage), { once: true });
  }

  bindCanvasToolsDrag();

  app.querySelector("#editorCanvasTools")?.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  app.querySelector("#newBoulder")?.addEventListener("click", createNewBoulder);

  app.querySelectorAll("[data-boulder-field]").forEach((input) => {
    const updateBoulderField = () => {
      if (!editorState.boulder) return;
      editorState.boulder[input.dataset.boulderField] = input.value;
      markBoulderDirty();
      refreshExportPanel();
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
      updateBoulderCoordinates(
        editorState.boulder,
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

  app.querySelector("#editorMapDetails")?.addEventListener("toggle", (event) => {
    editorState.areaBouldersOpen = event.currentTarget.open;
    if (!editorState.areaBouldersOpen) return;
    initEditorBoulderMap();
    setTimeout(() => editorBoulderMapInstance?.invalidateSize(), 50);
  });

  app.querySelectorAll(".photo-tab").forEach((button) => {
    button.addEventListener("click", () => {
      commitDraftToSelectedProblem();
      editorState.photo = editorState.boulder.photos.find((photo) => photo.id === button.dataset.photoId) ?? editorState.photo;
      resetDraft();
      renderEditor();
    });
  });

  app.querySelector("#problemSearch")?.addEventListener("input", (event) => {
    editorState.problemQuery = event.target.value;
    const query = editorState.problemQuery;
    let visible = 0;
    app.querySelectorAll(".problem-select").forEach((button) => {
      const problem = editorState.boulder?.problems?.find((item) => item.id === button.dataset.problemId);
      const match = problemMatchesQuery(problem, query);
      button.hidden = !match;
      if (match) visible += 1;
    });
    const count = app.querySelector(".editor-problem-search span:last-child");
    const total = editorState.boulder?.problems?.length ?? 0;
    if (count) count.textContent = `${visible}/${total}`;
    const empty = app.querySelector("#problemSearchEmpty");
    if (empty) empty.hidden = visible !== 0 || total === 0;
  });

  app.querySelectorAll(".problem-select").forEach((button) => {
    button.addEventListener("click", () => {
      commitDraftToSelectedProblem();
      const problem = editorState.boulder.problems.find((item) => item.id === button.dataset.problemId);
      editorState.selectedProblemId = problem?.id ?? null;
      editorState.editing = true;
      if (problem?.photoId) {
        const photo = editorState.boulder.photos?.find((item) => item.id === problem.photoId);
        if (photo) editorState.photo = photo;
      }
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
    editorState.editing = true;
    markBoulderDirty();
    resetDraft();
    renderEditor();
  });

  app.querySelectorAll("[data-problem-field]").forEach((input) => {
    const updateProblemField = () => {
      const problem = selectedProblem();
      if (!problem) return;
      const field = input.dataset.problemField;
      problem[field] = input.value;
      markBoulderDirty();

      const selectedButton = app.querySelector(`.problem-select[data-problem-id="${CSS.escape(editorState.selectedProblemId)}"]`);
      if (selectedButton) {
        selectedButton.querySelector("strong").textContent = `${[...app.querySelectorAll(".problem-select")].indexOf(selectedButton) + 1}. ${problem.nameJa}`;
        selectedButton.querySelector(".subtitle").textContent = `${problem.nameEn} · ${problem.style}`;
        selectedButton.querySelector(".chip").textContent = problem.grade;
      }

      refreshExportPanel();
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
      markBoulderDirty();
      app.querySelectorAll("#problemStyleChoices .style-choice").forEach((label) => {
        label.classList.toggle("active", label.querySelector("input").checked);
      });

      const selectedButton = app.querySelector(`.problem-select[data-problem-id="${CSS.escape(editorState.selectedProblemId)}"]`);
      if (selectedButton) selectedButton.querySelector(".subtitle").textContent = `${problem.nameEn} · ${problem.style}`;

      refreshExportPanel();
    });
  });

  app.querySelectorAll("[data-draft-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      editorState.draftMode = button.dataset.draftMode;
      editorState.editing = true;
      editorState.drawing = true;
      lastRestrictedLineClick = null;
      if (editorState.draftMode === "start") {
        ensureDraftStartHolds();
        editorState.selectedStartHoldIndex = editorState.draftStartHolds.length
          ? editorState.draftStartHolds.length - 1
          : null;
      } else if (editorState.draftMode === "line") {
        ensureLineStartsFromHolds();
      }
      renderEditor();
    });
  });

  app.querySelector("#undoPoint")?.addEventListener("click", () => {
    if (editorState.draftMode === "start") {
      editorState.draftStartHolds.pop();
      editorState.selectedStartHoldIndex = editorState.draftStartHolds.length
        ? editorState.draftStartHolds.length - 1
        : null;
      ensureLineStartsFromHolds();
    } else if (editorState.draftMode === "restricted") editorState.draftRestrictedHolds.pop();
    else if (editorState.draftMode === "restricted-line") undoRestrictedLinePoint();
    else if (editorState.draftMode === "delete") {
      const lastLine = editorState.draftPoints;
      if (lastLine.length) lastLine.pop();
    } else editorState.draftPoints.pop();
    commitDraftToSelectedProblem();
    renderEditor();
  });

  app.querySelector("#newRestrictedSection")?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!startNewRestrictedSection()) return;
    renderEditor();
  });

  app.querySelector("#finishEditing")?.addEventListener("click", () => {
    editorState.editing = false;
    commitDraftToSelectedProblem();
    renderEditor();
  });

  app.querySelector("#clearDraft")?.addEventListener("click", () => {
    if (editorState.draftMode === "start") {
      editorState.draftStartHolds = [];
      editorState.selectedStartHoldIndex = null;
    } else if (editorState.draftMode === "restricted") {
      editorState.draftRestrictedHolds = [];
    } else if (editorState.draftMode === "restricted-line") {
      editorState.draftRestrictedLines = [];
    } else {
      editorState.draftPoints = [];
    }
    lastRestrictedLineClick = null;
    commitDraftToSelectedProblem();
    renderEditor();
  });

  app.querySelector("#removeStartHold")?.addEventListener("click", () => {
    const selected = selectedDraftStartHold();
    if (!selected) return;
    deleteDraftPoint("start", selected.index);
    commitDraftToSelectedProblem();
    renderEditor();
  });

  const syncStartRadiusUi = (radius) => {
    const selected = selectedDraftStartHold();
    if (!selected) return;
    const center = normalizeStartHold(selected.hold);
    if (!center) return;

    let areaGroup = app.querySelector(`.topo-start-area.active[data-start-index="${selected.index}"]`);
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
    commitDraftToSelectedProblem();
    renderEditor();
  });

  app.querySelector("#makeMatchedStart")?.addEventListener("click", () => {
    const selected = selectedDraftStartHold();
    const current = selected ? (normalizeStartHold(selected.hold)?.r ?? 0) : 0;
    setSelectedStartRadius(current > 0 ? current : DEFAULT_START_AREA_RADIUS);
    commitDraftToSelectedProblem();
    renderEditor();
  });

  app.querySelector("#makePointStart")?.addEventListener("click", () => {
    setSelectedStartRadius(0);
    commitDraftToSelectedProblem();
    renderEditor();
  });

  app.querySelector("[data-seed-start]")?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    ensureDraftStartHolds();
    editorState.draftMode = "start";
    editorState.selectedStartHoldIndex = editorState.draftStartHolds.length ? 0 : null;
    ensureLineStartsFromHolds();
    commitDraftToSelectedProblem();
    renderEditor();
  });

  app.querySelectorAll(".editor-vertex, .topo-marker.start[data-point-kind], .topo-marker.restricted[data-point-kind]").forEach((marker) => {
    marker.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      event.stopPropagation();
      startVertexDrag(marker, event);
    });
  });

  app.querySelectorAll(".topo-number").forEach((marker) => {
    marker.addEventListener("click", (event) => {
      if (editorState.drawing) return;
      event.preventDefault();
      event.stopPropagation();
      const problemId = marker.dataset.problemId;
      if (!problemId || problemId === editorState.selectedProblemId) return;
      commitDraftToSelectedProblem();
      editorState.selectedProblemId = problemId;
      resetDraft();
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
      const point = pointFromStageEvent(moveEvent, stage);
      const radius = Math.max(0.5, Math.min(MAX_START_AREA_RADIUS, Math.hypot(point[0] - center.x, point[1] - center.y)));
      setSelectedStartRadius(radius);
      syncStartRadiusUi(Number(radius.toFixed(1)));
    };

    const stopDragging = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", stopDragging);
      ignorePhotoClickUntil = Date.now() + 250;
      commitDraftToSelectedProblem();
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
    markBoulderDirty();
    resetDraft();
    renderEditor();
  });

  const syncRestrictionNote = (event) => {
    editorState.restrictionNote = event.target.value;
    commitDraftToSelectedProblem();
    const other = event.target.id === "restrictionNote"
      ? app.querySelector("#restrictionNoteField")
      : app.querySelector("#restrictionNote");
    if (other && other.value !== editorState.restrictionNote) other.value = editorState.restrictionNote;
    refreshExportPanel();
  };

  app.querySelector("#restrictionNote")?.addEventListener("input", syncRestrictionNote);
  app.querySelector("#restrictionNoteField")?.addEventListener("input", syncRestrictionNote);

  app.querySelector("#editorExportPanel")?.addEventListener("click", (event) => {
    const scopeButton = event.target.closest("[data-json-scope]");
    if (scopeButton) {
      editorState.jsonScope = scopeButton.dataset.jsonScope;
      refreshExportPanel();
      return;
    }

    const selectButton = event.target.closest("[data-select-updated]");
    if (selectButton) {
      selectEditorBoulder(selectButton.dataset.selectUpdated);
      return;
    }

    const copyOne = event.target.closest("[data-copy-boulder]");
    if (copyOne) {
      event.preventDefault();
      void copyBoulderJson(copyOne.dataset.copyBoulder, copyOne);
      return;
    }

    const copyAll = event.target.closest("#copyLineJson");
    if (copyAll) {
      event.preventDefault();
      void copyExportJson(copyAll);
    }
  });

  app.querySelector("#topoStage")?.addEventListener("click", (event) => {
    if (Date.now() < ignorePhotoClickUntil) return;
    if (event.target.closest?.(".editor-canvas-tools, .topo-start-radius-handle, .editor-vertex, .topo-marker.start[data-point-kind], .topo-marker.restricted, [data-seed-start]")) return;
    if (!editorState.drawing && event.target.closest?.(".topo-number, .topo-marker.start")) return;

    const point = pointFromStageEvent(event, event.currentTarget);

    if (!editorState.drawing) {
      selectEditorProblemFromPhoto(event, point);
      return;
    }

    if (editorState.draftMode === "start") {
      const existingIndex = nearestStartHoldIndex(point, 3, editorState.draftStartHolds);
      if (existingIndex !== null) {
        activateStartHold(existingIndex);
        renderEditor();
        return;
      }
      editorState.draftStartHolds.push(point);
      editorState.selectedStartHoldIndex = editorState.draftStartHolds.length - 1;
      ensureLineStartsFromHolds();
    } else if (editorState.draftMode === "delete") {
      removeNearestPoint(point);
      pruneRestrictedLines();
    } else if (editorState.draftMode === "restricted") {
      editorState.draftRestrictedHolds.push(point);
    } else if (editorState.draftMode === "restricted-line") {
      addRestrictedLinePoint(point);
    } else if (insertOrAppendLinePoint(point) === "vertex") {
      return;
    }

    commitDraftToSelectedProblem();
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
