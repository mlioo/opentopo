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
  activeRestrictedLine: 0,
  selectedStartHoldIndex: null,
  startInspectorOpen: false,
  restrictionNote: "",
  canvasToolsPosition: null,
  problemQuery: "",
  boulderQuery: "",
  placeQuery: "",
  areas: [],
  exportOpen: false,
  guideOpen: false,
  pendingFocus: "",
  dirtyBoulderIds: new Set(),
  dirtyAreaIds: new Set(),
  workspace: "boulders",
  placeTarget: { kind: "area" },
  mapLayer: "area",
  jsonScope: "current",
  photoStatus: "",
  photoStatusError: false,
  unassignedPhotoSource: null,
  lineSpan: false,
  spanPhotoIds: [],
  spanDismissedProblemId: null,
  draftSegments: [],
  startPhotoId: null
};

const DEFAULT_START_AREA_RADIUS = 4;
const MAX_START_AREA_RADIUS = 16;
const PHOTO_MAX_EDGE = 1200;
const PHOTO_JPEG_QUALITY = 0.82;
const VERTEX_HIT_DISTANCE = 2.4;
const LINE_INSERT_DISTANCE = 2.6;
const RESTRICTED_SECTION_DOUBLE_CLICK_MS = 600;
const RESTRICTED_SECTION_DOUBLE_CLICK_DISTANCE = 1.6;

let lastRestrictedLineClick = null;
let lastSeededLineOrigin = null;
let ignoreMapClickUntil = 0;
let ignorePhotoClickUntil = 0;
let suppressPhotoTabClick = false;
let editorBoulderMapView = null;
let editorAreaMapView = null;
let editorFacilityMarkers = new Map();

const EDITOR_TOOL_ICONS = {
  line: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.4 16.2 7.8 8.4l4.1 3.7 4.7-8.3"/></svg>`,
  start: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true"><circle cx="10" cy="10" r="6.4"/><circle cx="10" cy="10" r="2.15" fill="currentColor" stroke="none"/></svg>`,
  restricted: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" aria-hidden="true"><circle cx="10" cy="10" r="6.4"/><path d="M5.6 14.4 14.4 5.6"/></svg>`,
  "restricted-line": `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-dasharray="3 2.4" aria-hidden="true"><path d="M3.5 14.6 16.5 5.4"/></svg>`,
  delete: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.6 7.4h10.8M8.2 7.4V5.7a1 1 0 0 1 1-1h1.6a1 1 0 0 1 1 1v1.7M7.4 7.4l.6 8.2h4l.6-8.2"/></svg>`,
  undo: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.8 8.8H3.4A6.4 6.4 0 1 0 4.6 6.4"/><path d="M4.8 8.8 2.6 6.2M4.8 8.8l2-2.7"/></svg>`,
  plus: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" aria-hidden="true"><path d="M10 4.6v10.8M4.6 10h10.8"/></svg>`,
  clear: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" aria-hidden="true"><path d="m6.2 6.2 7.6 7.6M13.8 6.2l-7.6 7.6"/></svg>`,
  drag: `<svg viewBox="0 0 12 20" fill="currentColor" aria-hidden="true"><circle cx="3.4" cy="4" r="1.25"/><circle cx="8.6" cy="4" r="1.25"/><circle cx="3.4" cy="10" r="1.25"/><circle cx="8.6" cy="10" r="1.25"/><circle cx="3.4" cy="16" r="1.25"/><circle cx="8.6" cy="16" r="1.25"/></svg>`,
  span: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.7" y="3.8" width="7.1" height="12.4" rx="1.2"/><rect x="11.2" y="3.8" width="7.1" height="12.4" rx="1.2"/><path d="M4.1 13.1 7.6 8.4l3.7 2.6 4.2-4.6"/></svg>`
};

const app = document.querySelector("#editorApp");
let editorBoulderMapInstance = null;
let editorBoulderMarkers = new Map();
const GRADE_OPTIONS = ["", "ungraded", "10級", "9級", "8級", "7級", "6級", "5級", "4級", "3級", "2級", "1級", "1段", "1段+", "2段", "2段+", "3段", "4段-", "4段", "5段"];
const AREA_PARKING_OPTIONS = [
  ["unknown", "Unknown"],
  ["available", "Available"],
  ["free", "Free"],
  ["paid", "Paid"],
  ["limited", "Limited"],
  ["forbidden", "Do not park"]
];
const LOT_PARKING_OPTIONS = [
  ["unknown", "Unknown"],
  ["free", "Free"],
  ["paid", "Paid"],
  ["limited", "Limited"],
  ["forbidden", "Do not park"]
];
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
  const segments = problemLineSegments(problem).map((segment) => ({
    photoId: segment.photoId,
    line: segment.line.map((point) => [point[0], point[1]])
  }));
  const photoId = editorState.photo?.id;
  if (editorState.lineSpan) {
    for (const id of editorState.spanPhotoIds ?? []) {
      if (!segments.some((segment) => segment.photoId === id)) segments.push({ photoId: id, line: [] });
    }
  }
  editorState.draftSegments = segments;
  editorState.startPhotoId = segments.find((segment) => segment.line.length)?.photoId || null;
  const current = photoId ? segments.find((segment) => segment.photoId === photoId) : null;
  if (current) {
    editorState.draftPoints = current.line;
  } else if (photoId && segments.length === 0) {
    editorState.draftPoints = [];
    editorState.draftSegments = [{ photoId, line: editorState.draftPoints }];
  } else {
    editorState.draftPoints = [];
  }
  editorState.draftStartHolds = clonePointList(problem?.startHolds);
  editorState.draftRestrictedHolds = clonePointList(problem?.restrictedHolds);
  editorState.draftRestrictedLines = cloneLineList(problem?.restrictedLines);
  editorState.activeRestrictedLine = Math.max(0, editorState.draftRestrictedLines.length - 1);
  editorState.selectedStartHoldIndex = null;
  editorState.startInspectorOpen = false;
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
  const overlay = stage.querySelector?.(":scope > .topo-overlay");
  const overlayRect = overlay?.getBoundingClientRect();
  const rect = overlayRect?.width > 1 && overlayRect?.height > 1 ? overlayRect : stage.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
  const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function photoOrderIndex(photoId) {
  const index = (editorState.boulder?.photos ?? []).findIndex((photo) => photo.id === photoId);
  return index === -1 ? 999 : index;
}

function orderPhotoIds(ids) {
  return [...new Set(ids)].filter((id) => photoOrderIndex(id) !== 999).sort((left, right) => photoOrderIndex(left) - photoOrderIndex(right));
}

function hasDraftMarks() {
  return editorState.draftStartHolds.length > 0
    || editorState.draftRestrictedHolds.length > 0
    || editorState.draftRestrictedLines.some((line) => line.length > 0);
}

function lineStartPhotoId() {
  const drawn = editorState.draftSegments.find((segment) => segment.line.length);
  if (drawn) return drawn.photoId;
  if (hasDraftMarks() && editorState.startPhotoId) return editorState.startPhotoId;
  return "";
}

function claimStartPhoto(photoId) {
  if (!photoId || editorState.draftSegments.some((segment) => segment.line.length)) return;
  editorState.startPhotoId = photoId;
  const index = editorState.draftSegments.findIndex((segment) => segment.photoId === photoId);
  if (index > 0) {
    const [segment] = editorState.draftSegments.splice(index, 1);
    editorState.draftSegments.unshift(segment);
  }
}

function adoptClimbPhoto(photoId) {
  if (!photoId) return;
  const segments = editorState.draftSegments;
  const index = segments.findIndex((segment) => segment.photoId === photoId);
  if (index < 0) return;
  const segment = segments[index];
  const othersDrawn = segments.some((item) => item.photoId !== photoId && item.line.length);
  const lockedStart = editorState.startPhotoId && hasDraftMarks() && editorState.startPhotoId !== photoId;
  if (!othersDrawn && !lockedStart) {
    if (index !== 0) {
      segments.splice(index, 1);
      segments.unshift(segment);
    }
    editorState.startPhotoId = photoId;
    return;
  }
  if (photoId === editorState.startPhotoId) {
    if (index !== 0) {
      segments.splice(index, 1);
      segments.unshift(segment);
    }
    return;
  }
  const without = segments.filter((item) => item.photoId !== photoId);
  let insertAt = 0;
  without.forEach((item, itemIndex) => {
    if (item.line.length || item.photoId === editorState.startPhotoId) insertAt = itemIndex + 1;
  });
  without.splice(insertAt, 0, segment);
  editorState.draftSegments = without;
}

function attachDraftLine() {
  const photoId = editorState.photo?.id;
  if (!photoId) return editorState.draftPoints;
  let segment = editorState.draftSegments.find((item) => item.photoId === photoId);
  if (!segment) {
    segment = { photoId, line: editorState.draftPoints };
    editorState.draftSegments.push(segment);
    return editorState.draftPoints;
  }
  if (segment.line !== editorState.draftPoints) {
    if (!segment.line.length) segment.line = editorState.draftPoints;
    else editorState.draftPoints = segment.line;
  }
  return editorState.draftPoints;
}

function focusSpanPhoto(photoId) {
  if (!photoId) return;
  attachDraftLine();
  const photo = editorState.boulder?.photos?.find((item) => item.id === photoId);
  if (photo) editorState.photo = photo;
  let segment = editorState.draftSegments.find((item) => item.photoId === photoId);
  if (!segment) {
    segment = { photoId, line: [] };
    editorState.draftSegments.push(segment);
  }
  editorState.draftPoints = segment.line;
}

function nextSpanPhotoId() {
  const photos = (editorState.boulder?.photos ?? []).map((photo) => photo.id);
  const included = new Set(editorState.spanPhotoIds ?? []);
  const last = editorState.spanPhotoIds?.[editorState.spanPhotoIds.length - 1];
  const start = Math.max(0, photos.indexOf(last));
  for (let index = start + 1; index < photos.length; index += 1) {
    if (!included.has(photos[index])) return photos[index];
  }
  return photos.find((id) => !included.has(id)) ?? null;
}

function adoptSpanForProblem(problem) {
  const photoIds = problemLineSegments(problem).map((segment) => segment.photoId);
  if (photoIds.length > 1 && (editorState.boulder?.photos?.length ?? 0) > 1) {
    editorState.lineSpan = true;
    editorState.spanPhotoIds = orderPhotoIds(photoIds);
    editorState.spanDismissedProblemId = null;
    return;
  }
  if (editorState.spanDismissedProblemId !== problem?.id) {
    editorState.lineSpan = false;
    editorState.spanPhotoIds = [];
  }
}

function toggleLineSpan() {
  const photos = editorState.boulder?.photos ?? [];
  if (photos.length < 2 || !selectedProblem()) return;
  if (editorState.lineSpan) {
    editorState.lineSpan = false;
    editorState.spanDismissedProblemId = editorState.selectedProblemId;
    commitDraftToSelectedProblem();
    renderEditor();
    return;
  }

  attachDraftLine();
  const ids = editorState.draftSegments.filter((segment) => segment.line.length).map((segment) => segment.photoId);
  if (editorState.photo?.id) ids.push(editorState.photo.id);
  let ordered = orderPhotoIds(ids);
  if (ordered.length < 2) {
    const all = photos.map((photo) => photo.id);
    const index = all.indexOf(editorState.photo?.id);
    const neighbor = all[index + 1] ?? all[index - 1];
    if (neighbor) ordered = orderPhotoIds([...ordered, neighbor]);
  }
  if (ordered.length < 2) return;
  editorState.spanPhotoIds = ordered;
  editorState.lineSpan = true;
  editorState.spanDismissedProblemId = null;
  editorState.editing = true;
  editorState.draftMode = "line";
  focusSpanPhoto(editorState.photo?.id);
  renderEditor();
}

function addSpanPhoto() {
  const nextId = nextSpanPhotoId();
  if (!nextId) return;
  editorState.spanPhotoIds = orderPhotoIds([...(editorState.spanPhotoIds ?? []), nextId]);
  focusSpanPhoto(nextId);
  renderEditor();
}

function removeSpanPhoto(photoId) {
  if ((editorState.spanPhotoIds ?? []).length < 2) return;
  const segment = editorState.draftSegments.find((item) => item.photoId === photoId);
  if (segment?.line.length && !window.confirm("Remove this photo from the line? The points on it will be deleted.")) return;
  if (photoId === lineStartPhotoId()) {
    editorState.draftStartHolds = [];
    editorState.draftRestrictedHolds = [];
    editorState.draftRestrictedLines = [];
    editorState.selectedStartHoldIndex = null;
    editorState.startPhotoId = null;
  }
  editorState.spanPhotoIds = editorState.spanPhotoIds.filter((id) => id !== photoId);
  editorState.draftSegments = editorState.draftSegments.filter((item) => item.photoId !== photoId);
  editorState.startPhotoId = editorState.draftSegments.find((item) => item.line.length)?.photoId || editorState.startPhotoId;
  if (editorState.startPhotoId === photoId) editorState.startPhotoId = null;
  if (editorState.photo?.id === photoId) {
    const nextId = editorState.startPhotoId || editorState.spanPhotoIds[0];
    editorState.photo = editorState.boulder?.photos?.find((photo) => photo.id === nextId) ?? null;
  }
  const next = editorState.draftSegments.find((item) => item.photoId === editorState.photo?.id);
  if (next) editorState.draftPoints = next.line;
  else if (editorState.photo?.id) {
    editorState.draftPoints = [];
    editorState.draftSegments.push({ photoId: editorState.photo.id, line: editorState.draftPoints });
  } else {
    editorState.draftPoints = [];
  }
  if (editorState.spanPhotoIds.length < 2) {
    editorState.lineSpan = false;
    editorState.spanDismissedProblemId = editorState.selectedProblemId;
  }
  commitDraftToSelectedProblem();
  renderEditor();
}

function reverseLineDirection() {
  attachDraftLine();
  const drawn = editorState.draftSegments.filter((segment) => segment.line.length);
  if (drawn.length < 2) return;
  const empty = editorState.draftSegments.filter((segment) => !segment.line.length);
  drawn.reverse();
  editorState.draftSegments = [...drawn, ...empty];
  editorState.startPhotoId = drawn[0].photoId;
  editorState.draftStartHolds = [];
  editorState.draftRestrictedHolds = [];
  editorState.draftRestrictedLines = [];
  editorState.selectedStartHoldIndex = null;
  editorState.startInspectorOpen = false;
  const startPhoto = editorState.boulder?.photos?.find((photo) => photo.id === drawn[0].photoId) ?? null;
  if (startPhoto) editorState.photo = startPhoto;
  editorState.draftPoints = drawn[0].line;
  commitDraftToSelectedProblem();
  renderEditor();
}

function undoActiveLinePoint() {
  attachDraftLine();
  if (editorState.draftPoints.length) {
    editorState.draftPoints.pop();
    return;
  }
  if (!editorState.lineSpan) return;
  const ordered = editorState.draftSegments;
  const index = ordered.findIndex((segment) => segment.photoId === editorState.photo?.id);
  for (let cursor = index - 1; cursor >= 0; cursor -= 1) {
    if (!ordered[cursor].line.length) continue;
    ordered[cursor].line.pop();
    editorState.photo = editorState.boulder?.photos?.find((photo) => photo.id === ordered[cursor].photoId) ?? editorState.photo;
    editorState.draftPoints = ordered[cursor].line;
    return;
  }
}

function clearActiveLine() {
  attachDraftLine();
  if (editorState.lineSpan) {
    editorState.draftSegments.forEach((segment) => {
      segment.line.length = 0;
    });
    const current = editorState.draftSegments.find((segment) => segment.photoId === editorState.photo?.id);
    editorState.draftPoints = current?.line ?? [];
  } else {
    editorState.draftPoints.length = 0;
  }
  if (!hasDraftMarks()) editorState.startPhotoId = null;
}

function committedLineSegments() {
  attachDraftLine();
  const seen = new Set();
  return editorState.draftSegments
    .filter((segment) => {
      if (!segment.photoId || !segment.line.length || seen.has(segment.photoId)) return false;
      seen.add(segment.photoId);
      return true;
    })
    .map((segment) => ({
      photoId: segment.photoId,
      line: segment.line.map((point) => [point[0], point[1]])
    }));
}

function editorLineFor(problem, photoId) {
  if (problem?.id === editorState.selectedProblemId && editorState.draftHydratedProblemId === problem.id) {
    const segment = editorState.draftSegments.find((item) => item.photoId === photoId);
    if (segment) return segment.line;
    if (photoId === editorState.photo?.id) return editorState.draftPoints;
    return [];
  }
  return problemLineOnPhoto(problem, photoId);
}

function editorLineRole(problem, photoId) {
  if (problem?.id !== editorState.selectedProblemId || editorState.draftHydratedProblemId !== problem.id) {
    return problemLineRole(problem, photoId);
  }
  const ordered = editorState.draftSegments.filter((segment) => segment.line.length);
  const index = ordered.findIndex((segment) => segment.photoId === photoId);
  const line = editorState.draftSegments.find((segment) => segment.photoId === photoId)?.line ?? [];
  if (index < 0) {
    return {
      line,
      index: -1,
      count: ordered.length,
      isStart: photoId === lineStartPhotoId(),
      isEnd: false,
      continuesBefore: false,
      continuesAfter: false
    };
  }
  return {
    line,
    index,
    count: ordered.length,
    isStart: index === 0,
    isEnd: index === ordered.length - 1,
    continuesBefore: index > 0,
    continuesAfter: index < ordered.length - 1
  };
}

function currentToolPointCount() {
  if (editorState.draftMode === "start") return editorState.draftStartHolds.length;
  if (editorState.draftMode === "restricted") return editorState.draftRestrictedHolds.length;
  if (editorState.draftMode === "restricted-line") return draftRestrictedLinePointCount();
  if (editorState.draftMode === "delete") return draftPointCount();
  if (editorState.lineSpan) return editorState.draftSegments.reduce((count, segment) => count + segment.line.length, 0);
  return editorState.draftPoints.length;
}

function editorModeHelp() {
  if (!editorState.editing) {
    return editorState.lineSpan
      ? "Line kept across these photos. Choose a tool to edit again."
      : "Line kept on this photo. Choose a tool to edit again.";
  }
  const lineCount = currentToolPointCount();
  const onStartPhoto = editorState.lineSpan ? " Start holds and off-limits marks stay on the photo where the line starts." : "";
  if (editorState.draftMode === "start") {
    return editorState.draftStartHolds.length
      ? `Drag a start to move it, or click the rock to add another. Resize matched starts with the handle.${onStartPhoto}`
      : `Click the photo where the problem starts. Drag to move it, then optionally expand it into a matched area.${onStartPhoto}`;
  }
  if (editorState.draftMode === "restricted") {
    return `Click to mark an off-limits hold. Drag to move, or switch to Erase to remove.${onStartPhoto}`;
  }
  if (editorState.draftMode === "restricted-line") {
    const finished = finishedRestrictedLineCount();
    const active = activeRestrictedLine();
    if (finished > 0 && active.length < 2) {
      return "Click the other arete to start a separate bound.";
    }
    if (finished > 1) {
      const which = activeRestrictedLineIndex() + 1;
      return `${finished} separate bounds. Extending bound ${which}. Choose another, or New bound for a different arete.`;
    }
    return `Click along a bound. New bound starts a separate one, for a second arete or another off-limits section.${onStartPhoto}`;
  }
  if (editorState.draftMode === "delete") {
    return "Click any point to remove it. Switch back to Line to keep drawing from the last remaining point.";
  }
  if (lineCount) {
    const across = editorState.lineSpan ? " The line follows the order you draw, so it can start on a later photo." : "";
    return `Click to extend · drag to move · click a segment to insert · ${lineCount} pts.${across}`;
  }
  if (editorState.lineSpan) {
    return "Click the photo where the problem starts, then continue onto the other photos. The start does not have to be the first photo.";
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

function problemHasDangerousLanding(problem, boulder = editorState.boulder) {
  return problem?.dangerousLanding === true || boulder?.dangerousLanding === true;
}

function landingSkullHtml(label = "Dangerous landing") {
  const safeLabel = escapeHtml(label);
  return `<svg class="landing-skull" viewBox="0 0 32 32" role="img" aria-label="${safeLabel}"><title>${safeLabel}</title><g fill="currentColor"><g transform="translate(16 24.6)"><g transform="rotate(-26)"><rect x="-9.2" y="-1.15" width="18.4" height="2.3" rx="1.15"/><circle cx="-9.3" cy="0" r="1.9"/><circle cx="9.3" cy="0" r="1.9"/></g><g transform="rotate(26)"><rect x="-9.2" y="-1.15" width="18.4" height="2.3" rx="1.15"/><circle cx="-9.3" cy="0" r="1.9"/><circle cx="9.3" cy="0" r="1.9"/></g></g><path fill-rule="evenodd" d="M16 .4C10.8.4 7.3 3.7 7.3 7.6c0 2.5 1.3 4.5 3.1 5.5l-.5.9c0 1.05 1 1.9 2.2 1.9h7.8c1.2 0 2.2-.85 2.2-1.9l-.5-.9c1.8-1 3.1-3 3.1-5.5C24.7 3.7 21.2.4 16 .4zM9.5 7.4a2.55 2.85 0 1 0 5.1 0 2.55 2.85 0 1 0-5.1 0zm7.9 0a2.55 2.85 0 1 0 5.1 0 2.55 2.85 0 1 0-5.1 0zM16 11.5c-.8 0-1.2.65-1 1.2.18.42.55.68 1 .68s.82-.26 1-.68c.2-.55-.2-1.2-1-1.2z"/></g></svg>`;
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

function problemRockKey(problem) {
  return String(problem?.sourceBoulder ?? "").trim();
}

function linkedPhotoProblems(photo = editorState.photo) {
  if (!photo?.id) return [];
  return (editorState.boulder?.problems ?? []).filter((problem) => problemUsesPhoto(problem, photo.id));
}

function photoRockKey(photo = editorState.photo) {
  const linked = linkedPhotoProblems(photo);
  if (linked.length > 0) {
    const keys = new Set(linked.map(problemRockKey));
    return keys.size === 1 ? [...keys][0] : undefined;
  }
  if (editorState.unassignedPhotoSource?.photoId === photo?.id) {
    return editorState.unassignedPhotoSource.key;
  }
  return null;
}

function problemBelongsOnPhoto(problem, photo = editorState.photo) {
  if (!problem || !photo) return false;
  if (problemLineSegments(problem).some((segment) => segment.photoId === photo.id)) return true;
  if (problemLineSegments(problem).length > 0) return false;
  if (problem.photoId === photo.id) return true;
  const key = photoRockKey(photo);
  if (key === null) return true;
  if (key === undefined) return false;
  return problemRockKey(problem) === key;
}

function problemIsEditableOnPhoto(problem, photo = editorState.photo) {
  if (!problem || !photo) return false;
  if (problem.id === editorState.selectedProblemId && editorState.lineSpan && (editorState.spanPhotoIds ?? []).includes(photo.id)) {
    return true;
  }
  return problemBelongsOnPhoto(problem, photo);
}

function retargetLinelessProblem(problem, photoId) {
  if (!problem || !photoId || problemLineSegments(problem).length > 0) return;
  if ((problem.line?.length ?? 0) > 0) return;
  if (problem.photoId === photoId) return;
  problem.photoId = photoId;
  problem.line = [];
  delete problem.segments;
  problem.startHolds = [];
  problem.restrictedHolds = [];
  problem.restrictedLines = [];
  markBoulderDirty();
}

function syncPhotoForProblem(problem, { stayIfVisible = false } = {}) {
  if (!problem) return;
  if (stayIfVisible && editorState.photo && problemUsesPhoto(problem, editorState.photo.id)) return;
  const startId = problemLineSegments(problem)[0]?.photoId || problem.photoId;
  if (startId) {
    const startPhoto = editorState.boulder?.photos?.find((item) => item.id === startId) ?? null;
    if (startPhoto) {
      editorState.photo = startPhoto;
      return;
    }
  }
  if (editorState.photo && problemBelongsOnPhoto(problem, editorState.photo)) return;
  const assigned = problem.photoId
    ? editorState.boulder?.photos?.find((item) => item.id === problem.photoId) ?? null
    : null;
  editorState.photo = assigned && problemBelongsOnPhoto(problem, assigned) ? assigned : null;
}

function problemMatchesQuery(problem, query = editorState.problemQuery, extra = []) {
  const needle = String(query ?? "").trim().toLowerCase();
  if (!needle) return true;
  return [
    problem?.nameJa,
    problem?.nameEn,
    problem?.grade,
    problem?.gradeRaw,
    problem?.style,
    problem?.id,
    problem?.sourceBoulder,
    ...extra
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .includes(needle);
}

function problemHasPhoto(problem) {
  return Boolean(String(problem?.photoId ?? "").trim());
}

function unphotographedAreaProblems(boulder = editorState.boulder) {
  return (editorState.area?.boulders ?? []).flatMap((source) => {
    if (!source || source.id === boulder?.id) return [];
    return (source.problems ?? [])
      .filter((problem) => !problemHasPhoto(problem))
      .map((problem) => ({ problem, boulder: source }));
  });
}

function showCatalogProblem(entry, query = editorState.problemQuery) {
  const needle = String(query ?? "").trim();
  const revealWithoutQuery = (editorState.boulder?.photos ?? []).length === 0;
  if (!needle) return revealWithoutQuery;
  return problemMatchesQuery(entry.problem, needle, [
    entry.boulder?.nameJa,
    entry.boulder?.nameEn,
    entry.boulder?.id
  ]);
}

function addAreaProblemToBoulder(boulderId, problemId) {
  const source = editorState.area?.boulders?.find((boulder) => boulder.id === boulderId);
  const problem = source?.problems?.find((item) => item.id === problemId);
  const destination = editorState.boulder;
  if (!source || !problem || !destination || source.id === destination.id || problemHasPhoto(problem)) return;
  if ((destination.problems ?? []).some((item) => item.id === problem.id)) return;

  commitDraftToSelectedProblem();
  source.problems = source.problems.filter((item) => item.id !== problem.id);
  destination.problems ??= [];
  destination.problems.push(problem);
  editorState.selectedProblemId = problem.id;
  editorState.editing = true;
  syncPhotoForProblem(problem);
  markBoulderDirty(source);
  markBoulderDirty(destination);
  resetDraft();
  renderEditor();
  const search = app.querySelector("#problemSearch");
  if (search) {
    search.focus();
    const end = search.value.length;
    search.setSelectionRange(end, end);
  }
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

function guideLetterFromIndex(index) {
  let n = index + 1;
  let letters = "";
  while (n > 0) {
    n -= 1;
    letters = String.fromCharCode(65 + (n % 26)) + letters;
    n = Math.floor(n / 26);
  }
  return letters;
}

function isProblemListBoulder(boulder) {
  return String(boulder?.id ?? "").endsWith("-problem-list");
}

function editableBoulders(area = editorState.area) {
  return (area?.boulders ?? []).filter((boulder) => !isProblemListBoulder(boulder));
}

function usedGuideLetters(boulders = editorState.area?.boulders ?? []) {
  return new Set(
    boulders
      .filter((boulder) => !isProblemListBoulder(boulder))
      .map((boulder) => String(boulder.guideLetter ?? "").trim().toUpperCase())
      .filter(Boolean)
  );
}

function nextGuideLetter(boulders = editorState.area?.boulders ?? []) {
  const used = usedGuideLetters(boulders);
  let index = 0;
  while (used.has(guideLetterFromIndex(index))) index += 1;
  return guideLetterFromIndex(index);
}

function ensureGuideLetters(boulders = editorState.area?.boulders ?? []) {
  const used = usedGuideLetters(boulders);
  boulders.forEach((boulder) => {
    if (isProblemListBoulder(boulder)) return;
    if (String(boulder.guideLetter ?? "").trim()) return;
    let index = 0;
    while (used.has(guideLetterFromIndex(index))) index += 1;
    const letter = guideLetterFromIndex(index);
    boulder.guideLetter = letter;
    used.add(letter);
  });
}

function createNewBoulder() {
  if (!editorState.area) return;
  commitDraftToSelectedProblem();

  ensureGuideLetters();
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
  registerBoulder(editorState.area, boulder);
  markBoulderDirty(boulder);
  editorState.boulderQuery = "";
  editorBoulderMapView = null;
  assignEditorBoulder(boulder, { sameArea: false });
  editorState.pendingFocus = "#boulderNameJa";
  syncEditorUrl();
  renderEditor();
}

function draftRestrictedLinePointCount() {
  return editorState.draftRestrictedLines.reduce((count, line) => count + line.length, 0);
}

function finishedRestrictedLineCount() {
  return editorState.draftRestrictedLines.filter((line) => line.length > 1).length;
}

function activeRestrictedLineIndex() {
  const lines = editorState.draftRestrictedLines;
  const index = editorState.activeRestrictedLine;
  if (!Number.isInteger(index) || index < 0 || index >= lines.length) {
    return Math.max(0, lines.length - 1);
  }
  return index;
}

function activeRestrictedLine() {
  return editorState.draftRestrictedLines[activeRestrictedLineIndex()] ?? [];
}

function canStartNewRestrictedSection() {
  return activeRestrictedLine().length >= 2;
}

function completeDraftRestrictedLines() {
  return editorState.draftRestrictedLines
    .filter((line) => line.length > 1)
    .map((line) => line.map((point) => [...point]));
}

function currentRestrictedDraftLine() {
  if (editorState.draftRestrictedLines.length === 0) {
    editorState.draftRestrictedLines.push([]);
    editorState.activeRestrictedLine = 0;
  }
  return editorState.draftRestrictedLines[activeRestrictedLineIndex()];
}

function restrictedLineGroupAt(_problem, groupIndex) {
  if (!Number.isInteger(groupIndex) || groupIndex < 0) return undefined;
  return editorState.draftRestrictedLines[groupIndex];
}

function startNewRestrictedSection() {
  const lines = editorState.draftRestrictedLines;
  const current = lines[activeRestrictedLineIndex()];
  if (!current || current.length < 2) return false;
  const emptyIndex = lines.findIndex((line) => line.length === 0);
  if (emptyIndex >= 0) editorState.activeRestrictedLine = emptyIndex;
  else {
    lines.push([]);
    editorState.activeRestrictedLine = lines.length - 1;
  }
  lastRestrictedLineClick = null;
  return true;
}

function selectRestrictedLine(index) {
  if (!Number.isInteger(index) || index < 0 || index >= editorState.draftRestrictedLines.length) return false;
  editorState.activeRestrictedLine = index;
  lastRestrictedLineClick = null;
  pruneRestrictedLines();
  return true;
}

function undoRestrictedLinePoint() {
  const lines = editorState.draftRestrictedLines;
  let index = Math.min(activeRestrictedLineIndex(), lines.length - 1);
  while (index >= 0) {
    const current = lines[index];
    if (!current || current.length === 0) {
      lines.splice(index, 1);
      index -= 1;
      continue;
    }
    current.pop();
    if (current.length === 0 && lines.length > 1) {
      lines.splice(index, 1);
      index -= 1;
    }
    editorState.activeRestrictedLine = Math.max(0, Math.min(index, lines.length - 1));
    return;
  }
  editorState.activeRestrictedLine = 0;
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
    const isCurrent = index === activeRestrictedLineIndex();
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
  const activeLine = editorState.draftRestrictedLines[activeRestrictedLineIndex()] ?? null;
  editorState.draftRestrictedLines = editorState.draftRestrictedLines.filter((line) => {
    if (line.length > 1) return true;
    return line === activeLine && editorState.draftMode === "restricted-line";
  });
  const next = activeLine ? editorState.draftRestrictedLines.indexOf(activeLine) : -1;
  editorState.activeRestrictedLine = next >= 0 ? next : Math.max(0, editorState.draftRestrictedLines.length - 1);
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
  if (editorState.photo?.id && lineStartPhotoId() && editorState.photo.id !== lineStartPhotoId()) return false;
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
  attachDraftLine();
  const line = editorState.draftPoints;
  const wasEmpty = line.length === 0;
  ensureLineStartsFromHolds();
  let action = "append";
  if (line.length === 0) {
    line.push(point);
  } else if (nearestVertexIndex(point, line, VERTEX_HIT_DISTANCE) !== null) {
    return "vertex";
  } else {
    let best = null;
    for (let index = 0; index < line.length - 1; index += 1) {
      const hit = closestPointOnSegment(point, line[index], line[index + 1]);
      if (!best || hit.distance < best.distance) best = { ...hit, index };
    }
    if (best && best.distance <= LINE_INSERT_DISTANCE && best.t > 0.08 && best.t < 0.92) {
      line.splice(best.index + 1, 0, [Number(best.point[0].toFixed(1)), Number(best.point[1].toFixed(1))]);
      action = "insert";
    } else {
      line.push(point);
    }
  }
  if (wasEmpty && line.length > 0) adoptClimbPhoto(editorState.photo?.id);
  return action;
}

function removeNearestPoint(point) {
  const problem = selectedProblem();
  if (!problem) return false;

  const onStartPhoto = !editorState.photo?.id || editorState.photo.id === lineStartPhotoId();
  const pointGroups = onStartPhoto
    ? [
      editablePoints(problem, "line", editorState.draftPoints),
      editablePoints(problem, "startHolds", editorState.draftStartHolds),
      editablePoints(problem, "restrictedHolds", editorState.draftRestrictedHolds),
      ...editorState.draftRestrictedLines
    ]
    : [editablePoints(problem, "line", editorState.draftPoints)];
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

function photoPreviewSrc(photo) {
  return photo?.previewSrc ?? photo?.src ?? photo?.originalSrc ?? "";
}

function selectedPhotoPreviewSrc() {
  return photoPreviewSrc(editorState.photo);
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

  const ratio = (width / height).toFixed(6);
  return ` style="--topo-photo-aspect: ${width} / ${height}; --topo-photo-ratio: ${ratio};"`;
}

function photoForBoulderJson(photo) {
  if (!photo) return null;
  const {
    previewSrc: _previewSrc,
    thumb: _thumb,
    originalSrc: _originalSrc,
    sourceSrc,
    sourceFileName: _sourceFileName,
    imageBytes: _imageBytes,
    optimizedForContribution: _optimizedForContribution,
    contributionPath: _contributionPath,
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

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 102.4) / 10} KB`;
  return `${Math.round(bytes / (1024 * 102.4)) / 10} MB`;
}

function exportBoulders() {
  if (editorState.jsonScope === "updated") return dirtyBoulders();
  return editorState.boulder ? [editorState.boulder] : [];
}

function uploadedPhotos(boulders = exportBoulders()) {
  const images = [];
  const seen = new Set();
  for (const boulder of boulders) {
    for (const photo of boulder?.photos ?? []) {
      if (!photo?.optimizedForContribution || seen.has(photo.src)) continue;
      seen.add(photo.src);
      images.push(photo);
    }
  }
  return images;
}

function photoBase64(photo) {
  const preview = String(photo?.previewSrc ?? "");
  const marker = "base64,";
  const index = preview.indexOf(marker);
  return index === -1 ? "" : preview.slice(index + marker.length);
}

function contributionImage(photo, includeImageData) {
  const bytes = photo.imageBytes ?? 0;
  return {
    path: photo.contributionPath || photo.src,
    contentType: "image/jpeg",
    width: photo.width ?? null,
    height: photo.height ?? null,
    bytes,
    base64: includeImageData
      ? photoBase64(photo)
      : `[optimized JPEG, ${formatBytes(bytes)}, included when you copy or download]`
  };
}

function boulderContributionText(boulder, includeImageData) {
  const serialized = serializeBoulder(boulder);
  const images = uploadedPhotos([boulder]);
  if (!images.length) return JSON.stringify(serialized, null, 2);
  return JSON.stringify({
    file: boulderSourcePath(boulder),
    boulder: serialized,
    images: images.map((photo) => contributionImage(photo, includeImageData))
  }, null, 2);
}

function problemForBoulderJson(problem, boulder = editorState.boulder) {
  if (!problem) return null;
  const fallbackPhotoId = boulder === editorState.boulder
    ? (editorState.photo?.id ?? "")
    : "";
  const sourceProblem = {
    ...problem,
    photoId: problem.photoId ?? fallbackPhotoId,
    line: problem.line ?? []
  };

  if (!sourceProblem.firstAscensionist) delete sourceProblem.firstAscensionist;
  if (!sourceProblem.dangerousLanding) delete sourceProblem.dangerousLanding;
  return sourceProblem;
}

const boulderOwners = new WeakMap();

function registerBoulder(area, boulder) {
  if (area && boulder) boulderOwners.set(boulder, area);
}

function areaForBoulder(boulder) {
  return boulderOwners.get(boulder) ?? editorState.area;
}

function boulderDirtyKey(boulder) {
  const area = areaForBoulder(boulder);
  return `${area?.id ?? ""}:${boulder?.id ?? ""}`;
}

function isBoulderDirty(boulder) {
  return Boolean(boulder?.id) && editorState.dirtyBoulderIds.has(boulderDirtyKey(boulder));
}

function markBoulderDirty(boulder = editorState.boulder) {
  if (!boulder?.id) return;
  const wasMultiple = editorState.dirtyBoulderIds.size > 1;
  editorState.dirtyBoulderIds.add(boulderDirtyKey(boulder));
  if (!wasMultiple && editorState.dirtyBoulderIds.size > 1) {
    editorState.jsonScope = "updated";
  }
  if (boulder !== editorState.boulder) {
    editorState.jsonScope = "updated";
  }
}

function isAreaDirty(area = editorState.area) {
  return Boolean(area?.id) && editorState.dirtyAreaIds.has(area.id);
}

function markAreaDirty(area = editorState.area) {
  if (!area?.id) return;
  editorState.dirtyAreaIds.add(area.id);
  editorState.jsonScope = "updated";
}

function pendingEditCount() {
  return editorState.dirtyBoulderIds.size + editorState.dirtyAreaIds.size;
}

function dirtyEntries() {
  const entries = [];
  for (const area of editorState.areas ?? []) {
    for (const boulder of area.boulders ?? []) {
      if (isBoulderDirty(boulder)) entries.push({ area, boulder });
    }
  }
  return entries;
}

function dirtyBoulders() {
  return dirtyEntries().map((entry) => entry.boulder);
}

function otherDirtyAreas() {
  return (editorState.areas ?? []).flatMap((area) => {
    if (area.id === editorState.area?.id) return [];
    const count = (area.boulders ?? []).filter((boulder) => isBoulderDirty(boulder)).length;
    return count ? [{ area, count }] : [];
  });
}

function boulderLabel(boulder) {
  if (!boulder) return "";
  return boulder.guideLetter ? `${boulder.guideLetter}. ${boulder.nameJa}` : (boulder.nameJa ?? boulder.id);
}

function boulderSourcePath(boulder) {
  const area = areaForBoulder(boulder);
  if (!boulder || !area) return "";
  const relative = boulder.sourceFile || `boulders/${boulder.id}.json`;
  return `content/areas/${area.id}/${relative}`;
}

function serializeArea(area) {
  if (!area) return null;
  const clone = JSON.parse(JSON.stringify(area));
  delete clone.loadedProblemCount;
  if (clone.attractions && typeof clone.attractions === "object") {
    if (clone.attractions.sourceFile) clone.attractions = clone.attractions.sourceFile;
    else delete clone.attractions;
  }
  clone.boulders = (area.boulders ?? []).map((boulder) => boulder.sourceFile || `boulders/${boulder.id}.json`);
  return clone;
}

function serializeBoulder(boulder) {
  if (!boulder) return null;
  const isSelected = boulder === editorState.boulder;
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

  const serialized = {
    ...rest,
    photos: (boulder.photos ?? []).map(photoForBoulderJson),
    problems
  };
  if (!serialized.dangerousLanding) delete serialized.dangerousLanding;
  return serialized;
}

function updatedBouldersPayload() {
  const groups = new Map();
  const ensure = (area) => {
    let group = groups.get(area.id);
    if (!group) {
      group = { areaId: area.id, updates: [] };
      groups.set(area.id, group);
    }
    return group;
  };

  for (const entry of dirtyEntries()) {
    ensure(entry.area).updates.push({
      path: boulderSourcePath(entry.boulder),
      boulder: serializeBoulder(entry.boulder)
    });
  }

  for (const area of editorState.areas ?? []) {
    if (!isAreaDirty(area)) continue;
    const group = ensure(area);
    group.areaPath = `content/areas/${area.id}/area.json`;
    group.area = serializeArea(area);
  }

  const list = [...groups.values()].map((group) => {
    const item = { areaId: group.areaId };
    if (group.areaPath) {
      item.areaPath = group.areaPath;
      item.area = group.area;
    }
    if (group.updates.length) item.updates = group.updates;
    return item;
  });

  if (list.length <= 1) {
    return list[0] ?? { areaId: editorState.area?.id ?? "", updates: [] };
  }
  return { areas: list };
}

function exportJsonText(includeImageData = false) {
  if (editorState.jsonScope === "updated") {
    const payload = updatedBouldersPayload();
    const images = uploadedPhotos(dirtyBoulders());
    if (images.length) {
      payload.images = images.map((photo) => contributionImage(photo, includeImageData));
    }
    return JSON.stringify(payload, null, 2);
  }
  return boulderContributionText(editorState.boulder, includeImageData);
}

function dirtyChipLabel() {
  const dirty = pendingEditCount();
  if (dirty === 1) return "Copy 1 edit";
  if (dirty > 1) return `Copy ${dirty} edits`;
  return "Copy JSON";
}

function boulderMarkerClass(boulder) {
  const isActive = boulder.id === editorState.boulder?.id;
  const isDirty = isBoulderDirty(boulder);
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
  if (chip) {
    chip.textContent = dirtyChipLabel();
    chip.classList.toggle("is-dirty", pendingEditCount() > 0);
  }
  app.querySelector("[data-workspace='area']")?.classList.toggle("has-edits", isAreaDirty(editorState.area));
  app.querySelector("[data-workspace='boulders']")?.classList.toggle("has-edits", (editorState.area?.boulders ?? []).some((boulder) => isBoulderDirty(boulder)));

  (editorState.area?.boulders ?? []).forEach((boulder) => {
    setBoulderMarkerAppearance(boulder);
    const isActive = boulder.id === editorState.boulder?.id;
    const isDirty = isBoulderDirty(boulder);
    const pin = app.querySelector(`.editor-boulder-pin[data-boulder-id="${CSS.escape(boulder.id)}"]`);
    pin?.classList.toggle("dirty", isDirty);
    pin?.classList.toggle("active", isActive);
    const row = app.querySelector(`.editor-boulder-list [data-select-boulder="${CSS.escape(boulder.id)}"]`)?.closest("li");
    row?.classList.toggle("dirty", isDirty);
    row?.classList.toggle("active", isActive);
  });
}

function refreshExportPanel() {
  const panel = app.querySelector("#editorExportPanel");
  if (panel) panel.innerHTML = renderExportPanelInner();
  refreshDirtyIndicators();
}

function renderExportPanelInner() {
  const entries = dirtyEntries();
  const areas = (editorState.areas ?? []).filter((area) => isAreaDirty(area));
  const total = entries.length + areas.length;
  const updatedScope = editorState.jsonScope === "updated";
  const copyDisabled = updatedScope && total === 0;
  const imageCount = uploadedPhotos().length;
  const photoSuffix = imageCount === 1 ? " with 1 photo" : imageCount > 1 ? ` with ${imageCount} photos` : "";
  const areaCount = new Set([...entries.map((entry) => entry.area.id), ...areas.map((area) => area.id)]).size;
  const copyLabel = updatedScope
    ? (total === 0
      ? "Copy updates"
      : `Copy ${total} update${total === 1 ? "" : "s"}${areaCount > 1 ? ` from ${areaCount} areas` : ""}${photoSuffix}`)
    : `Copy boulder JSON${photoSuffix}`;

  return `
    <div class="editor-json-scope" role="tablist" aria-label="JSON export">
      <button type="button" class="${updatedScope ? "" : "active"}" data-json-scope="current" aria-selected="${updatedScope ? "false" : "true"}">This boulder</button>
      <button type="button" class="${updatedScope ? "active" : ""}" data-json-scope="updated" aria-selected="${updatedScope ? "true" : "false"}">All edits (${total})</button>
    </div>
    ${updatedScope ? `
      <ul class="editor-updated-list">
        ${areas.map((area) => `
          <li class="${area === editorState.area ? "active" : ""}">
            <button type="button" class="editor-updated-select" data-select-area="${escapeHtml(area.id)}" data-open-area>
              <strong>${escapeHtml(area.nameEn || area.nameJa || area.id)}</strong>
              <span>content/areas/${escapeHtml(area.id)}/area.json</span>
            </button>
          </li>
        `).join("")}
        ${entries.map(({ area, boulder }) => `
          <li class="${boulder === editorState.boulder ? "active" : ""}">
            <button type="button" class="editor-updated-select" data-select-updated="${escapeHtml(boulder.id)}" data-area-id="${escapeHtml(area.id)}">
              <strong>${escapeHtml(boulderLabel(boulder))}</strong>
              <span>${escapeHtml(`${area.nameEn || area.nameJa} · ${boulderSourcePath(boulder)}`)}</span>
            </button>
            <button type="button" class="secondary-action editor-copy-one" data-copy-boulder="${escapeHtml(boulder.id)}" data-area-id="${escapeHtml(area.id)}">Copy</button>
          </li>
        `).join("")}
        ${total === 0 ? `<li class="editor-updated-empty">Change a boulder, a line, parking, or the area location. Edits collect here.</li>` : ""}
      </ul>
      ${areas.length ? `<p class="summary">Area JSON keeps boulder file paths. Save it over <code>content/areas/…/area.json</code>.</p>` : ""}
    ` : ""}
    <label class="json-label" for="lineJson">${updatedScope ? "Updated JSON" : "Boulder JSON"}</label>
    <textarea id="lineJson" readonly class="${updatedScope && total > 1 ? "editor-json-multiple" : ""}">${escapeHtml(exportJsonText(false))}</textarea>
    <button class="secondary-action full-width" id="copyLineJson" ${copyDisabled ? "disabled" : ""}>${copyLabel}</button>
    ${imageCount ? `
      <button class="secondary-action full-width" id="downloadContribution" type="button" ${copyDisabled ? "disabled" : ""}>Download JSON with photos</button>
      <p class="editor-photo-export-note">New photos are resized to a 1200px JPEG before export. Copy or download includes each one as base64. Save that file to <code>images[].path</code>, then commit the boulder JSON without the <code>images</code> field.</p>
    ` : ""}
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

function downloadTextFile(filename, value) {
  const url = URL.createObjectURL(new Blob([value], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function copyBoulderJson(boulderId, button, areaId = editorState.area?.id) {
  const area = editorState.areas?.find((item) => item.id === areaId) ?? editorState.area;
  const boulder = area?.boulders?.find((item) => item.id === boulderId);
  if (!boulder) return;
  if (boulder === editorState.boulder) commitDraftToSelectedProblem();
  await copyText(boulderContributionText(boulder, true), button);
}

async function copyExportJson(button) {
  commitDraftToSelectedProblem();
  await copyText(exportJsonText(true), button);
}

function downloadExportJson() {
  commitDraftToSelectedProblem();
  const value = exportJsonText(true);
  const areaIds = new Set([
    ...dirtyEntries().map((entry) => entry.area.id),
    ...(editorState.areas ?? []).filter((area) => isAreaDirty(area)).map((area) => area.id)
  ]);
  const filename = editorState.jsonScope === "updated"
    ? (areaIds.size > 1 ? "opentopo-updates.json" : `${[...areaIds][0] ?? "opentopo"}-updates.json`)
    : `${editorState.boulder?.id ?? "boulder"}-contribution.json`;
  downloadTextFile(filename, value);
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

function areaHasMapOrigin(area = editorState.area) {
  const coordinates = area?.coordinates;
  return Number.isFinite(Number(coordinates?.lat)) && Number.isFinite(Number(coordinates?.lng));
}

function boulderLatLng(area, boulder) {
  if (boulder?.coordinates) return [boulder.coordinates.lat, boulder.coordinates.lng];
  if (!boulder?.map) return null;

  const origin = area?.coordinates;
  const local = boulder?.map ?? { x: 50, y: 50 };
  if (!areaHasMapOrigin(area) || !origin) return null;

  return [
    origin.lat + ((50 - local.y) / 50) * 0.0038,
    origin.lng + ((local.x - 50) / 50) * 0.0048
  ];
}

function editorMapAvailable(area = editorState.area) {
  if (areaHasMapOrigin(area)) return true;
  return editableBoulders(area).some((boulder) => boulderLatLng(area, boulder));
}

function localMapFromCoordinates(area, coordinates) {
  const origin = area?.coordinates;
  if (!origin || !coordinates) return { x: 50, y: 50 };

  return {
    x: clampPercent(50 + ((coordinates.lng - origin.lng) / 0.0048) * 50),
    y: clampPercent(50 - ((coordinates.lat - origin.lat) / 0.0038) * 50)
  };
}

function boulderMatchesQuery(boulder, query = editorState.boulderQuery) {
  const needle = String(query ?? "").trim().toLowerCase();
  if (!needle) return true;
  return [boulder?.nameJa, boulder?.nameEn, boulder?.guideLetter, boulder?.id]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .includes(needle);
}

function renderEditorBoulderList(boulders, selected) {
  return `
    <ul class="editor-boulder-list" aria-label="Area boulders">
      ${boulders.map((boulder) => `
        <li class="${boulder === selected ? "active" : ""} ${isBoulderDirty(boulder) ? "dirty" : ""}" ${boulderMatchesQuery(boulder) ? "" : "hidden"}>
          <button type="button" class="editor-boulder-select" data-select-boulder="${escapeHtml(boulder.id)}">
            <span class="editor-boulder-letter">${escapeHtml(boulder.guideLetter ?? "")}</span>
            <span class="editor-boulder-names">
              <strong>${escapeHtml(boulder.nameJa || boulder.id)}</strong>
              <span>${escapeHtml(boulder.nameEn || boulder.id)}</span>
            </span>
          </button>
        </li>
      `).join("")}
    </ul>
  `;
}

function areaChoiceLabel(area) {
  const edited = isAreaDirty(area) || (area.boulders ?? []).some((boulder) => isBoulderDirty(boulder));
  const label = [area.nameEn || area.nameJa, area.prefecture].filter(Boolean).join(" · ");
  return edited ? `${label} · edited` : label;
}

function labeledOptions(options, selectedValue) {
  const known = new Set(options.map(([value]) => value));
  const extra = selectedValue && !known.has(selectedValue) ? [[selectedValue, selectedValue]] : [];
  return [...options, ...extra].map(([value, label]) => (
    `<option value="${escapeHtml(value)}" ${value === selectedValue ? "selected" : ""}>${escapeHtml(label)}</option>`
  )).join("");
}

function searchPlaces(query) {
  const needle = String(query ?? "").trim().toLowerCase();
  if (!needle) return [];
  const results = [];
  for (const area of editorState.areas ?? []) {
    const areaText = [area.nameJa, area.nameEn, area.prefecture, area.region, area.id].filter(Boolean).join(" ").toLowerCase();
    if (areaText.includes(needle)) results.push({ kind: "area", area });
    for (const boulder of area.boulders ?? []) {
      if (isProblemListBoulder(boulder)) continue;
      const boulderText = [boulder.nameJa, boulder.nameEn, boulder.id, boulder.guideLetter].filter(Boolean).join(" ").toLowerCase();
      if (boulderText.includes(needle)) results.push({ kind: "boulder", area, boulder });
    }
  }
  return results.slice(0, 16);
}

function renderPlaceResults() {
  const panel = app.querySelector("#placeResults");
  if (!panel) return;
  const query = String(editorState.placeQuery ?? "").trim();
  if (!query) {
    panel.hidden = true;
    panel.innerHTML = "";
    return;
  }
  const results = searchPlaces(query);
  panel.hidden = false;
  panel.innerHTML = results.length
    ? results.map((result) => {
      if (result.kind === "area") {
        const count = editableBoulders(result.area).length;
        return `<button type="button" data-place-area="${escapeHtml(result.area.id)}"><strong>${escapeHtml(result.area.nameJa || result.area.nameEn)}</strong><span>${escapeHtml([result.area.nameEn, result.area.prefecture, `${count} boulders`].filter(Boolean).join(" · "))}</span></button>`;
      }
      return `<button type="button" data-place-area="${escapeHtml(result.area.id)}" data-place-boulder="${escapeHtml(result.boulder.id)}"><strong>${escapeHtml(result.boulder.nameJa || result.boulder.id)}</strong><span>${escapeHtml([result.area.nameEn || result.area.nameJa, result.boulder.nameEn].filter(Boolean).join(" · "))}</span></button>`;
    }).join("")
    : `<p class="editor-place-empty">No matching area or boulder.</p>`;
}

function renderEditorTopbar() {
  const dirty = pendingEditCount();
  const workspace = editorState.workspace === "area" ? "area" : "boulders";
  const areas = editorState.areas ?? [];
  const areaDirty = isAreaDirty(editorState.area);
  const boulderDirty = (editorState.area?.boulders ?? []).some((boulder) => isBoulderDirty(boulder));
  return `
    <header class="editor-topbar">
      <a class="editor-brand" href="index.html">
        <span>OpenTopo</span>
        <strong>Editor</strong>
      </a>
      <div class="editor-mode-switch" role="tablist" aria-label="What to edit">
        <button type="button" role="tab" data-workspace="boulders" aria-selected="${workspace === "boulders"}" class="${workspace === "boulders" ? "active" : ""} ${boulderDirty ? "has-edits" : ""}">Boulders</button>
        <button type="button" role="tab" data-workspace="area" aria-selected="${workspace === "area"}" class="${workspace === "area" ? "active" : ""} ${areaDirty ? "has-edits" : ""}">Area</button>
      </div>
      <label class="visually-hidden" for="areaSelect">Area</label>
      <select id="areaSelect" class="editor-area-select">
        ${areas.map((area) => `<option value="${escapeHtml(area.id)}" ${area.id === editorState.area?.id ? "selected" : ""}>${escapeHtml(areaChoiceLabel(area))}</option>`).join("")}
      </select>
      <div class="editor-place-search">
        <label class="visually-hidden" for="placeSearch">Find an area or boulder</label>
        <input id="placeSearch" type="search" placeholder="Search" value="${escapeHtml(editorState.placeQuery)}" autocomplete="off">
        <div class="editor-place-results" id="placeResults" hidden></div>
      </div>
      <div class="editor-topbar-actions">
        <button type="button" class="editor-guide-launch" id="editorGuide" aria-label="How to use the editor" title="How to use the editor">i</button>
        <button type="button" class="secondary-action editor-export-launch ${dirty ? "is-dirty" : ""}" id="editorDirtyChip">${escapeHtml(dirtyChipLabel())}</button>
        <a class="secondary-action" href="index.html">Back</a>
      </div>
    </header>
  `;
}

function renderEditorNav() {
  const boulders = editableBoulders();
  const selected = editorState.boulder;
  return `
    <aside class="editor-nav">
      <section class="editor-nav-section editor-nav-boulders">
        <div class="editor-nav-head">
          <h2>Boulders</h2>
          <button type="button" class="editor-add" data-new-boulder>Add</button>
        </div>
        <label class="editor-problem-search">
          <span class="visually-hidden">Filter boulders</span>
          <input id="boulderSearch" type="search" placeholder="Filter" value="${escapeHtml(editorState.boulderQuery)}" autocomplete="off">
        </label>
        ${boulders.length ? renderEditorBoulderList(boulders, selected) : `<p class="editor-problem-empty">No boulders yet.</p>`}
      </section>
    </aside>
  `;
}

function renderProblemPicker() {
  const boulder = editorState.boulder;
  if (!boulder) return "";
  const allProblems = boulder.problems ?? [];
  const catalogProblems = unphotographedAreaProblems();
  const pickingFromList = (boulder.photos ?? []).length === 0 && catalogProblems.length > 0;
  const query = String(editorState.problemQuery ?? "").trim();
  return `
    <div class="editor-problem-picker">
      <div class="editor-nav-head">
        <h2>Problems</h2>
        <button type="button" class="editor-add" data-new-problem>Add</button>
      </div>
      <label class="editor-problem-search">
        <span class="visually-hidden">Search problems</span>
        <input id="problemSearch" type="search" placeholder="Search problems" value="${escapeHtml(editorState.problemQuery)}" autocomplete="off">
      </label>
      <div class="problem-list topo-problems ${pickingFromList ? "is-picking" : ""}">
        ${allProblems.map((problem, index) => {
          const spanCount = problemLineSegments(problem).length;
          return `
          <button class="problem-row problem-select ${problem.id === editorState.selectedProblemId ? "active" : ""}" type="button" data-problem-id="${escapeHtml(problem.id)}" ${problemMatchesQuery(problem) ? "" : "hidden"}>
            <strong>${index + 1}. ${escapeHtml(problem.nameJa || problem.id)}</strong>
            <span class="chips">${problemHasDangerousLanding(problem) ? landingSkullHtml() : ""}${spanCount > 1 ? `<span class="chip">${spanCount} photos</span>` : ""}<span class="chip">${escapeHtml(problem.grade || "—")}</span></span>
          </button>
        `;
        }).join("")}
        ${allProblems.length === 0 ? `<p class="editor-problem-empty">No problems yet.</p>` : ""}
      </div>
      ${catalogProblems.length ? `
        <details class="editor-catalog" ${pickingFromList || query ? "open" : ""}>
          <summary>Not on a photo yet</summary>
          <div class="editor-problem-catalog" id="problemCatalog" ${catalogProblems.some((entry) => showCatalogProblem(entry)) ? "" : "hidden"}>
            ${catalogProblems.map(({ problem, boulder: source }) => `
              <button class="problem-row problem-add" type="button" data-add-boulder="${escapeHtml(source.id)}" data-add-problem="${escapeHtml(problem.id)}" ${showCatalogProblem({ problem, boulder: source }) ? "" : "hidden"}>
                <strong>${escapeHtml(problem.nameJa)}</strong>
                <span class="chips"><span class="chip">Add</span></span>
              </button>
            `).join("")}
          </div>
        </details>
      ` : ""}
      <p class="editor-problem-empty" id="problemSearchEmpty" ${query && !allProblems.some((problem) => problemMatchesQuery(problem)) && !catalogProblems.some((entry) => showCatalogProblem(entry)) ? "" : "hidden"}>No matching problems.</p>
    </div>
  `;
}

function renderBoulderInspector() {
  const selected = editorState.boulder;
  if (!selected) {
    return `
      <section class="editor-card">
        <h2>Boulder</h2>
        <p class="summary">Add a boulder, then set its name and GPS.</p>
        <button class="secondary-action" type="button" data-new-boulder>Add boulder</button>
      </section>
    `;
  }

  const selectedCoordinates = selected.coordinates ?? null;
  const showMap = editorMapAvailable();
  return `
    <section class="editor-card">
      <label class="editor-field">
        <span class="json-label">Japanese name</span>
        <input id="boulderNameJa" data-boulder-field="nameJa" value="${escapeHtml(selected.nameJa ?? "")}">
      </label>
      <label class="editor-field">
        <span class="json-label">English name</span>
        <input id="boulderNameEn" data-boulder-field="nameEn" value="${escapeHtml(selected.nameEn ?? "")}">
      </label>
      <label class="style-choice danger-landing-choice ${selected.dangerousLanding ? "active" : ""}">
        <input id="boulderDangerousLanding" type="checkbox" ${selected.dangerousLanding ? "checked" : ""}>
        Dangerous landing
      </label>
      ${showMap ? `
        <div class="local-map real-map editor-boulder-map" id="editorBoulderMap" aria-label="Boulder GPS map"></div>
      ` : ""}
      <div class="tool-row editor-map-fields editor-coordinate-fields">
        <label>
          <span class="json-label">Latitude</span>
          <input id="boulderLat" type="number" inputmode="decimal" step="0.000001" value="${selectedCoordinates ? roundCoordinate(selectedCoordinates.lat) ?? "" : ""}" autocomplete="off">
        </label>
        <label>
          <span class="json-label">Longitude</span>
          <input id="boulderLng" type="number" inputmode="decimal" step="0.000001" value="${selectedCoordinates ? roundCoordinate(selectedCoordinates.lng) ?? "" : ""}" autocomplete="off">
        </label>
      </div>
      ${showMap ? "" : `<p class="summary">Enter latitude and longitude to place this boulder.</p>`}
    </section>
  `;
}

function renderProblemInspector(activeProblem) {
  if (!editorState.boulder) return "";
  return `
    <section class="editor-card">
      ${renderProblemPicker()}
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
          <label class="style-choice danger-landing-choice ${activeProblem.dangerousLanding ? "active" : ""}">
            <input id="problemDangerousLanding" type="checkbox" ${activeProblem.dangerousLanding ? "checked" : ""}>
            Dangerous landing
          </label>
          <label class="json-label">Style tags</label>
          ${renderStyleChoices(activeProblem)}
          <label class="json-label" for="restrictionNoteField">Off-limits note</label>
          <textarea id="restrictionNoteField" rows="2" placeholder="Optional">${escapeHtml(editorState.restrictionNote)}</textarea>
        </div>
        <button class="secondary-action danger-action" id="deleteProblem" type="button">Delete problem</button>
      ` : `<p class="summary">Select a problem, or add one. Lines stay on the photo.</p>`}
    </section>
  `;
}

function mapLayer() {
  return editorState.mapLayer === "parking" || editorState.mapLayer === "washroom"
    ? editorState.mapLayer
    : "area";
}

function placeTargetMatches(kind, index) {
  const target = editorState.placeTarget ?? { kind: "area" };
  if (kind === "area") return target.kind === "area";
  return target.kind === kind && target.index === index;
}

function placeTargetLabel() {
  const area = editorState.area;
  const target = editorState.placeTarget ?? { kind: "area" };
  if (target.kind === "parking") {
    const lot = area?.parkingLots?.[target.index];
    if (!lot) return "Parking";
    return `${target.index + 1}. ${lot.name || "Parking"}`;
  }
  if (target.kind === "washroom") {
    const room = area?.washrooms?.[target.index];
    if (!room) return "Toilet";
    return `${target.index + 1}. ${room.name || "Toilet"}`;
  }
  return "Area center";
}

function mapPlaceCaption() {
  const layer = mapLayer();
  const target = editorState.placeTarget ?? { kind: "area" };
  if (layer === "parking") {
    if (target.kind !== "parking" || !editorState.area?.parkingLots?.[target.index]) {
      return "Add a lot and select it, then click the map.";
    }
    return `Click the map to place <strong>${escapeHtml(placeTargetLabel())}</strong>.`;
  }
  if (layer === "washroom") {
    if (target.kind !== "washroom" || !editorState.area?.washrooms?.[target.index]) {
      return "Add a toilet and select it, then click the map.";
    }
    return `Click the map to place <strong>${escapeHtml(placeTargetLabel())}</strong>.`;
  }
  return `Click the map to move <strong>${escapeHtml(placeTargetLabel())}</strong>.`;
}

function coordinateFields(key, coordinates) {
  const lat = coordinates ? roundCoordinate(coordinates.lat) ?? "" : "";
  const lng = coordinates ? roundCoordinate(coordinates.lng) ?? "" : "";
  return `
    <label>
      <span class="json-label">Latitude</span>
      <input data-coord="${escapeHtml(key)}" data-coord-part="lat" type="number" inputmode="decimal" step="0.000001" value="${lat}" autocomplete="off">
    </label>
    <label>
      <span class="json-label">Longitude</span>
      <input data-coord="${escapeHtml(key)}" data-coord-part="lng" type="number" inputmode="decimal" step="0.000001" value="${lng}" autocomplete="off">
    </label>
  `;
}

function parkingTypeLabel(value) {
  return LOT_PARKING_OPTIONS.find(([type]) => type === value)?.[1] || value || "Unknown";
}

function renderParkingFields(lot, index) {
  if (!lot) return "";
  return `
    <div class="editor-facility-editor">
      <header class="editor-nav-head">
        <h3>${escapeHtml(lot.name || "Parking")}</h3>
        <button type="button" class="editor-remove" data-remove-parking="${index}">Remove</button>
      </header>
      <div class="editor-area-grid">
        <label class="editor-field">
          <span class="json-label">Name</span>
          <input data-parking-index="${index}" data-parking-field="name" value="${escapeHtml(lot.name ?? "")}">
        </label>
        <label class="editor-field">
          <span class="json-label">Japanese name</span>
          <input data-parking-index="${index}" data-parking-field="nameJa" value="${escapeHtml(lot.nameJa ?? "")}">
        </label>
        <label class="editor-field">
          <span class="json-label">Type</span>
          <select data-parking-index="${index}" data-parking-field="type">${labeledOptions(LOT_PARKING_OPTIONS, lot.type || "unknown")}</select>
        </label>
        <label class="editor-field">
          <span class="json-label">Capacity</span>
          <input data-parking-index="${index}" data-parking-field="capacity" value="${escapeHtml(lot.capacity ?? "")}" inputmode="numeric">
        </label>
        ${coordinateFields(`parking:${index}`, lot.coordinates)}
        <label class="editor-field is-wide">
          <span class="json-label">Google Maps link</span>
          <input data-parking-index="${index}" data-parking-field="googleMapsUrl" value="${escapeHtml(lot.googleMapsUrl ?? "")}" placeholder="https://maps.app.goo.gl/…">
        </label>
        <label class="editor-field is-wide">
          <span class="json-label">Notes</span>
          <textarea data-parking-index="${index}" data-parking-field="notes" rows="2">${escapeHtml(lot.notes ?? "")}</textarea>
        </label>
        <label class="editor-field is-wide">
          <span class="json-label">Notes in Japanese</span>
          <textarea data-parking-index="${index}" data-parking-field="notesJa" rows="2">${escapeHtml(lot.notesJa ?? "")}</textarea>
        </label>
      </div>
    </div>
  `;
}

function renderWashroomFields(room, index) {
  if (!room) return "";
  return `
    <div class="editor-facility-editor">
      <header class="editor-nav-head">
        <h3>${escapeHtml(room.name || "Washroom")}</h3>
        <button type="button" class="editor-remove" data-remove-washroom="${index}">Remove</button>
      </header>
      <div class="editor-area-grid">
        <label class="editor-field is-wide">
          <span class="json-label">Name</span>
          <input data-washroom-index="${index}" data-washroom-field="name" value="${escapeHtml(room.name ?? "")}">
        </label>
        ${coordinateFields(`washroom:${index}`, room.coordinates)}
        <label class="editor-field is-wide">
          <span class="json-label">Google Maps link</span>
          <input data-washroom-index="${index}" data-washroom-field="googleMapsUrl" value="${escapeHtml(room.googleMapsUrl ?? "")}" placeholder="https://maps.app.goo.gl/…">
        </label>
        <label class="editor-field is-wide">
          <span class="json-label">Notes</span>
          <textarea data-washroom-index="${index}" data-washroom-field="notes" rows="2">${escapeHtml(room.notes ?? "")}</textarea>
        </label>
        <label class="editor-field is-wide">
          <span class="json-label">Notes in Japanese</span>
          <textarea data-washroom-index="${index}" data-washroom-field="notesJa" rows="2">${escapeHtml(room.notesJa ?? "")}</textarea>
        </label>
      </div>
    </div>
  `;
}

function selectedFacilityIndex(kind) {
  const target = editorState.placeTarget;
  if (target?.kind !== kind || !Number.isInteger(target.index)) return -1;
  return target.index;
}

function renderParkingSection(lots) {
  const selectedIndex = selectedFacilityIndex("parking");
  return `
    <ul class="editor-facility-list">
      ${lots.map((lot, index) => `
        <li>
          <button type="button" class="editor-facility-row ${index === selectedIndex ? "active" : ""}" data-place-target="parking:${index}">
            <span class="editor-facility-index is-parking">${index + 1}</span>
            <strong>${escapeHtml(lot.name || "Parking")}</strong>
            <span class="editor-facility-meta">${escapeHtml(lot.coordinates ? parkingTypeLabel(lot.type) : "No pin")}</span>
          </button>
        </li>
      `).join("")}
    </ul>
    ${selectedIndex >= 0 ? renderParkingFields(lots[selectedIndex], selectedIndex) : ""}
  `;
}

function renderWashroomSection(rooms) {
  const selectedIndex = selectedFacilityIndex("washroom");
  return `
    <ul class="editor-facility-list">
      ${rooms.map((room, index) => `
        <li>
          <button type="button" class="editor-facility-row ${index === selectedIndex ? "active" : ""}" data-place-target="washroom:${index}">
            <span class="editor-facility-index is-washroom">${index + 1}</span>
            <strong>${escapeHtml(room.name || "Toilet")}</strong>
            <span class="editor-facility-meta">${room.coordinates ? "Pinned" : "No pin"}</span>
          </button>
        </li>
      `).join("")}
    </ul>
    ${selectedIndex >= 0 ? renderWashroomFields(rooms[selectedIndex], selectedIndex) : ""}
  `;
}

function renderMapLayerSwitch() {
  const layer = mapLayer();
  const options = [
    ["area", "Area"],
    ["parking", "Parking"],
    ["washroom", "Toilets"]
  ];
  return `
    <div class="editor-mode-switch editor-map-layer" role="tablist" aria-label="What to place on the map">
      ${options.map(([value, label]) => `
        <button type="button" role="tab" data-map-layer="${value}" aria-selected="${layer === value}" class="${layer === value ? "active" : ""}">${label}</button>
      `).join("")}
    </div>
  `;
}

function renderMapSide(area) {
  const layer = mapLayer();
  const lots = area?.parkingLots ?? [];
  const rooms = area?.washrooms ?? [];
  if (layer === "parking") {
    return `
      ${renderMapLayerSwitch()}
      <header class="editor-nav-head">
        <h2>Parking</h2>
        <button type="button" class="editor-add" data-add-parking>Add</button>
      </header>
      <label class="editor-field">
        <span class="json-label">Parking at this area</span>
        <select data-area-field="parking">${labeledOptions(AREA_PARKING_OPTIONS, area.parking || "unknown")}</select>
      </label>
      <p class="editor-map-caption">${mapPlaceCaption()}</p>
      ${lots.length ? renderParkingSection(lots) : `<p class="summary">No parking lots yet.</p>`}
    `;
  }
  if (layer === "washroom") {
    return `
      ${renderMapLayerSwitch()}
      <header class="editor-nav-head">
        <h2>Toilets</h2>
        <button type="button" class="editor-add" data-add-washroom>Add</button>
      </header>
      <label class="editor-check">
        <input data-area-field="toilets" type="checkbox" ${area.toilets ? "checked" : ""}>
        Toilets available
      </label>
      <p class="editor-map-caption">${mapPlaceCaption()}</p>
      ${rooms.length ? renderWashroomSection(rooms) : `<p class="summary">No toilet pins yet.</p>`}
    `;
  }
  return `
    ${renderMapLayerSwitch()}
    <header class="editor-nav-head">
      <h2>Area</h2>
    </header>
    <p class="editor-map-caption">${mapPlaceCaption()}</p>
    <div class="editor-area-grid">
      <label class="editor-field">
        <span class="json-label">Japanese name</span>
        <input data-area-field="nameJa" value="${escapeHtml(area.nameJa ?? "")}">
      </label>
      <label class="editor-field">
        <span class="json-label">English name</span>
        <input data-area-field="nameEn" value="${escapeHtml(area.nameEn ?? "")}">
      </label>
      <label class="editor-field">
        <span class="json-label">Prefecture</span>
        <input data-area-field="prefecture" value="${escapeHtml(area.prefecture ?? "")}">
      </label>
      <label class="editor-field">
        <span class="json-label">Approach minutes</span>
        <input data-area-field="approachMinutes" type="number" min="0" step="1" value="${escapeHtml(area.approachMinutes ?? "")}">
      </label>
      ${coordinateFields("area", area.coordinates)}
      <label class="editor-field is-wide">
        <span class="json-label">Access note</span>
        <textarea data-area-field="accessNote" rows="3">${escapeHtml(area.accessNote ?? "")}</textarea>
      </label>
      <label class="editor-field is-wide">
        <span class="json-label">Access note in Japanese</span>
        <textarea data-area-field="accessNoteJa" rows="3">${escapeHtml(area.accessNoteJa ?? "")}</textarea>
      </label>
    </div>
  `;
}

function renderAreaPage() {
  const area = editorState.area;
  return `
    <div class="editor-area-page" id="editorAreaPage">
      <section class="editor-area-map-card">
        <div class="editor-map-layout">
          <div class="local-map real-map editor-area-map" id="editorAreaMap" aria-label="Area map"></div>
          <div class="editor-map-side">
            ${renderMapSide(area)}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderGuideDrawer() {
  return `
    <div class="editor-export-backdrop" id="editorGuideBackdrop">
      <div class="editor-export-sheet editor-guide" role="dialog" aria-modal="true" aria-labelledby="guideTitle">
        <header class="editor-card-head">
          <div>
            <p class="eyebrow">Editor</p>
            <h2 id="guideTitle">How to contribute</h2>
          </div>
          <button type="button" class="editor-icon-button" id="closeGuide" aria-label="Close">×</button>
        </header>
        <section>
          <h3>Edit</h3>
          <ol>
            <li>Pick an area from the menu, or search for an area or boulder.</li>
            <li><strong>Boulders</strong> is for names, GPS, photos, problems, and the line on the photo. Click from the start toward the topout. For a line that crosses photos, turn on <strong>Across</strong> and draw each piece from where it enters to where it leaves.</li>
            <li><strong>Area</strong> is for the location, parking, and toilets. A map click moves the pin you have selected.</li>
            <li>You can switch areas in one visit. Edits stay in this browser until you copy them. Reloading clears them.</li>
          </ol>
        </section>
        <section>
          <h3>Open a pull request</h3>
          <ol>
            <li>Click <strong>Copy JSON</strong>. Use <strong>All edits</strong> when you changed more than one file.</li>
            <li>On <a href="https://github.com/mlioo/opentopo" target="_blank" rel="noopener noreferrer">GitHub</a>, open a pull request.</li>
            <li>Replace the file named in the copy panel. Boulder lines and problems go in <code>content/areas/&lt;area&gt;/boulders/</code>. Location, parking, and toilets go in <code>content/areas/&lt;area&gt;/area.json</code>.</li>
            <li>For a new photo, download the JSON with photos, save each image to the listed path, and leave the <code>images</code> field out of the committed file.</li>
            <li>Say what changed, which area, and why. Use photos you took or have permission to share.</li>
          </ol>
          <p class="summary"><a href="https://github.com/mlioo/opentopo/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener noreferrer">Contribution notes</a> cover file names, photo size, and what not to copy from guidebooks.</p>
        </section>
      </div>
    </div>
  `;
}

function renderEditorOverlays() {
  return `
    ${editorState.guideOpen ? renderGuideDrawer() : ""}
    ${editorState.exportOpen ? renderExportDrawer() : ""}
  `;
}

function renderExportDrawer() {
  return `
    <div class="editor-export-backdrop" id="editorExportBackdrop">
      <div class="editor-export-sheet" role="dialog" aria-modal="true" aria-labelledby="exportTitle">
        <header class="editor-card-head">
          <div>
            <p class="eyebrow">Pull request</p>
            <h2 id="exportTitle">Copy your edits</h2>
          </div>
          <button type="button" class="editor-icon-button" id="closeExport" aria-label="Close">×</button>
        </header>
        <p class="summary">Copy one boulder, or everything changed in this session.</p>
        <div id="editorExportPanel">${renderExportPanelInner()}</div>
      </div>
    </div>
  `;
}

function renderEmptyStage() {
  return `
    <div class="editor-stage-empty">
      <p class="eyebrow">${escapeHtml(editorState.area?.nameEn || editorState.area?.nameJa || "")}</p>
      <h2>No boulders here yet</h2>
      <p>Add a boulder, set its GPS, then add a photo and problems. The line editor appears on the photo.</p>
      <button class="secondary-action" type="button" data-new-boulder>Add boulder</button>
    </div>
  `;
}

function finishEditorRender() {
  watchTopoPhotoFrames(app);
  if (editorState.lineSpan && editorState.photo?.id) {
    const pane = app.querySelector(`.topo-span-photo[data-photo-id="${CSS.escape(editorState.photo.id)}"]`);
    pane?.scrollIntoView({ inline: "nearest", block: "nearest" });
  }
  if (editorState.pendingFocus) {
    const target = app.querySelector(editorState.pendingFocus);
    editorState.pendingFocus = "";
    target?.focus();
    if (target && typeof target.select === "function") target.select();
  }
  renderPlaceResults();
}

function renderPhotoUpload(id = "photoUploadEmpty") {
  return `
    <div class="photo-upload-card">
      <div>
        <p class="eyebrow">Boulder photo</p>
        <strong>Add a topo photo</strong>
        <p class="summary">Upload a local image. It is resized to a 1200px JPEG and included with the contribution JSON.</p>
      </div>
      <label class="photo-upload-target" for="${id}">
        <span>Choose photo</span>
        <input id="${id}" type="file" accept="image/*" data-photo-upload>
      </label>
    </div>
  `;
}

function problemHasDrawnGeometry(problem) {
  return Boolean(
    problem?.line?.length
    || problemLineSegments(problem).length
    || problem?.startHolds?.length
    || problem?.restrictedHolds?.length
    || problem?.restrictedLines?.some((line) => line.length)
  );
}

function clearProblemPhotoGeometry(problem) {
  problem.photoId = "";
  problem.line = [];
  delete problem.segments;
  problem.startHolds = [];
  problem.restrictedHolds = [];
  problem.restrictedLines = [];
}

function dropPhotoFromProblem(problem, photoId) {
  const segments = problemLineSegments(problem);
  const wasStart = segments[0]?.photoId === photoId || (!segments.length && problem.photoId === photoId);
  const remaining = segments.filter((segment) => segment.photoId !== photoId);
  if (wasStart) {
    problem.startHolds = [];
    problem.restrictedHolds = [];
    problem.restrictedLines = [];
    problem.restrictionNote = "";
  }
  if (!remaining.length) {
    clearProblemPhotoGeometry(problem);
    return;
  }
  problem.photoId = remaining[0].photoId;
  problem.line = remaining[0].line.map((point) => [...point]);
  if (remaining.length > 1) {
    problem.segments = remaining.map((segment) => ({
      photoId: segment.photoId,
      line: segment.line.map((point) => [...point])
    }));
  } else {
    delete problem.segments;
  }
}

function removeEditorPhoto(photoId) {
  const boulder = editorState.boulder;
  if (!boulder?.photos || !photoId) return;
  const index = boulder.photos.findIndex((photo) => photo.id === photoId);
  if (index < 0) return;

  const photo = boulder.photos[index];
  const linked = (boulder.problems ?? []).filter((problem) => problemUsesPhoto(problem, photoId));
  const drawnCount = linked.filter((problem) => problemLineOnPhoto(problem, photoId).length || (!problemLineSegments(problem).length && problem.photoId === photoId && problemHasDrawnGeometry(problem))).length;
  const label = photo.caption || `photo ${index + 1}`;
  const lineNote = drawnCount
    ? ` ${drawnCount === 1 ? "The line on this photo" : `${drawnCount} lines on this photo`} will be cleared so they can be redrawn.`
    : "";
  if (!window.confirm(`Remove “${label}”?${lineNote}`)) return;

  if (editorState.photo?.id === photoId) resetDraft();
  else commitDraftToSelectedProblem();

  linked.forEach((problem) => dropPhotoFromProblem(problem, photoId));
  boulder.photos.splice(index, 1);
  if (editorState.unassignedPhotoSource?.photoId === photoId) editorState.unassignedPhotoSource = null;
  if (editorState.photo?.id === photoId) {
    editorState.photo = null;
    editorState.drawing = false;
  }
  editorState.photoStatus = "";
  editorState.photoStatusError = false;
  markBoulderDirty(boulder);
  resetDraft();
  renderEditor();
}

function applyEditorPhotoOrder(photoIds) {
  const photos = editorState.boulder?.photos;
  if (!photos) return false;
  const currentIds = photos.map((photo) => photo.id);
  if (photoIds.length !== currentIds.length || photoIds.join("\0") === currentIds.join("\0")) return false;
  const byId = new Map(photos.map((photo) => [photo.id, photo]));
  if (photoIds.some((id) => !byId.has(id))) return false;
  editorState.boulder.photos = photoIds.map((id) => byId.get(id));
  if (editorState.lineSpan) editorState.spanPhotoIds = orderPhotoIds(editorState.spanPhotoIds);
  markBoulderDirty();
  return true;
}

function photoTabDropIndex(tabs, clientX, dragged) {
  const items = [...tabs.querySelectorAll(".photo-tab-item")].filter((item) => item !== dragged);
  const index = items.findIndex((item) => {
    const rect = item.getBoundingClientRect();
    return clientX < rect.left + rect.width / 2;
  });
  return index < 0 ? items.length : index;
}

function movePhotoTab(tabs, item, index) {
  const items = [...tabs.querySelectorAll(".photo-tab-item")].filter((node) => node !== item);
  const before = items[index] ?? tabs.querySelector(".photo-tab-add");
  if (before) {
    if (item.nextElementSibling !== before) tabs.insertBefore(item, before);
  } else if (tabs.lastElementChild !== item) {
    tabs.appendChild(item);
  }
  tabs.querySelectorAll(".photo-tab span").forEach((label, labelIndex) => {
    label.textContent = String(labelIndex + 1);
  });
}

function bindPhotoTabReorder() {
  const tabs = app.querySelector(".editor-photo-tabs");
  const items = [...(tabs?.querySelectorAll(".photo-tab-item") ?? [])];
  if (!tabs || items.length < 2) return;

  items.forEach((item) => {
    const handle = item.querySelector(".photo-tab");
    if (!handle) return;

    handle.addEventListener("dragstart", (event) => event.preventDefault());
    handle.addEventListener("pointerdown", (event) => {
      if (event.button != null && event.button !== 0) return;
      const pointerId = event.pointerId;
      const startX = event.clientX;
      const startY = event.clientY;
      let dragging = false;

      const onMove = (moveEvent) => {
        if (moveEvent.pointerId !== pointerId) return;
        if (!dragging) {
          if (Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) < 5) return;
          dragging = true;
          item.classList.add("is-dragging");
          tabs.classList.add("is-reordering");
          handle.setPointerCapture(pointerId);
        }
        moveEvent.preventDefault();
        const edge = 28;
        const bounds = tabs.getBoundingClientRect();
        if (moveEvent.clientX < bounds.left + edge) tabs.scrollLeft -= 14;
        else if (moveEvent.clientX > bounds.right - edge) tabs.scrollLeft += 14;
        movePhotoTab(tabs, item, photoTabDropIndex(tabs, moveEvent.clientX, item));
      };

      const finish = (endEvent) => {
        if (endEvent.pointerId !== pointerId) return;
        handle.removeEventListener("pointermove", onMove);
        handle.removeEventListener("pointerup", finish);
        handle.removeEventListener("pointercancel", finish);
        if (!dragging) return;
        endEvent.preventDefault();
        if (handle.hasPointerCapture?.(pointerId)) handle.releasePointerCapture(pointerId);
        suppressPhotoTabClick = true;
        item.classList.remove("is-dragging");
        tabs.classList.remove("is-reordering");
        const order = [...tabs.querySelectorAll(".photo-tab")].map((button) => button.dataset.photoId);
        if (applyEditorPhotoOrder(order)) renderEditor();
        window.setTimeout(() => {
          suppressPhotoTabClick = false;
        }, 0);
      };

      handle.addEventListener("pointermove", onMove);
      handle.addEventListener("pointerup", finish);
      handle.addEventListener("pointercancel", finish);
    });
  });
}

function renderPhotoTabs() {
  const photos = editorState.boulder?.photos ?? [];
  const reorderable = photos.length > 1;
  const spanned = new Set(editorState.lineSpan ? editorState.spanPhotoIds ?? [] : []);
  return `
    <div class="photo-tabs editor-photo-tabs" aria-label="Boulder photos">
      ${photos.map((photo, index) => `
        <div class="photo-tab-item ${photo.id === editorState.photo?.id ? "active" : ""} ${spanned.has(photo.id) ? "in-span" : ""}">
          <button class="photo-tab ${photo.id === editorState.photo?.id ? "active" : ""} ${spanned.has(photo.id) ? "in-span" : ""}" type="button" data-photo-id="${photo.id}" title="${escapeHtml([photo.caption, spanned.has(photo.id) ? "In this line" : "", reorderable ? "Drag to reorder" : ""].filter(Boolean).join(" · "))}">
            <img src="${escapeHtml(photoThumbSrc(photo))}" alt="" draggable="false" loading="lazy" decoding="async">
            <span>${index + 1}</span>
          </button>
          <button class="photo-tab-remove" type="button" data-remove-photo="${escapeHtml(photo.id)}" aria-label="Remove ${escapeHtml(photo.caption || `photo ${index + 1}`)}" title="Remove photo">×</button>
        </div>
      `).join("")}
      <label class="photo-tab-add" title="Add photo" aria-label="Add photo">
        +
        <input class="visually-hidden" type="file" accept="image/*" data-photo-upload>
      </label>
    </div>
  `;
}

function resetDraft() {
  editorState.draftPoints = [];
  editorState.draftSegments = [];
  editorState.startPhotoId = null;
  editorState.draftStartHolds = [];
  editorState.draftRestrictedHolds = [];
  editorState.draftRestrictedLines = [];
  editorState.activeRestrictedLine = 0;
  editorState.selectedStartHoldIndex = null;
  editorState.startInspectorOpen = false;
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
  const photoId = editorState.photo?.id;
  const photoProblems = (editorState.boulder?.problems ?? []).filter((problem) => problemLineOnPhoto(problem, photoId).length);
  const clickedId = event.target.closest?.(".topo-line, .topo-number")?.dataset?.problemId ?? null;
  const nearest = photoProblems
    .map((problem) => ({ problem, distance: distanceToProblemLine(point, problemLineOnPhoto(problem, photoId)) }))
    .sort((a, b) => a.distance - b.distance)[0];
  const problemId = clickedId || ((nearest && nearest.distance <= 7) ? nearest.problem.id : null);
  if (!problemId) return false;
  if (problemId === editorState.selectedProblemId) return true;

  commitDraftToSelectedProblem();
  editorState.selectedProblemId = problemId;
  const problem = selectedProblem();
  adoptSpanForProblem(problem);
  syncPhotoForProblem(problem, { stayIfVisible: true });
  resetDraft();
  renderEditor();
  return true;
}

const EDITOR_SCROLL_SELECTORS = [
  ".editor-stage-column",
  ".editor-nav",
  ".editor-inspector",
  ".editor-boulder-list",
  ".topo-problems",
  ".editor-map-side",
  ".editor-workspace.is-area"
];

let lastEditorRenderKey = { areaId: null, boulderId: null, workspace: null };

function captureEditorScroll() {
  return {
    areaId: lastEditorRenderKey.areaId,
    boulderId: lastEditorRenderKey.boulderId,
    workspace: lastEditorRenderKey.workspace,
    windowX: window.scrollX,
    windowY: window.scrollY,
    tops: EDITOR_SCROLL_SELECTORS.map((selector) => {
      const element = app.querySelector(selector);
      return [selector, element?.scrollTop ?? 0];
    })
  };
}

function rememberEditorRenderKey() {
  lastEditorRenderKey = {
    areaId: editorState.area?.id ?? null,
    boulderId: editorState.boulder?.id ?? null,
    workspace: editorState.workspace
  };
}

function editorScrollTop(saved, selector) {
  return saved.tops.find(([item]) => item === selector)?.[1] ?? 0;
}

function restoreEditorScroll(saved) {
  if (!saved) return;
  const sameArea = saved.areaId === (editorState.area?.id ?? null);
  const sameWorkspace = saved.workspace === editorState.workspace;
  if (!sameArea || !sameWorkspace) return;

  const sameBoulder = saved.boulderId === (editorState.boulder?.id ?? null);
  const selectors = sameBoulder
    ? EDITOR_SCROLL_SELECTORS
    : [".editor-nav", ".editor-boulder-list"];

  selectors.forEach((selector) => {
    const element = app.querySelector(selector);
    if (element) element.scrollTop = editorScrollTop(saved, selector);
  });

  window.scrollTo(saved.windowX, saved.windowY);
}

function scrollEditorProblemIntoView(problemId = editorState.selectedProblemId) {
  if (!problemId) return;
  const list = app.querySelector(".topo-problems");
  const row = list?.querySelector(`.problem-select[data-problem-id="${CSS.escape(problemId)}"]`);
  if (!list || !row) return;
  const listRect = list.getBoundingClientRect();
  const rowRect = row.getBoundingClientRect();
  if (rowRect.top < listRect.top) list.scrollTop -= listRect.top - rowRect.top;
  else if (rowRect.bottom > listRect.bottom) list.scrollTop += rowRect.bottom - listRect.bottom;
}

function activateStartHold(index) {
  ensureDraftStartHolds();
  if (!Number.isInteger(index) || !editorState.draftStartHolds[index]) return false;
  editorState.draftMode = "start";
  editorState.editing = true;
  editorState.drawing = true;
  editorState.selectedStartHoldIndex = index;
  editorState.startInspectorOpen = true;
  return true;
}

function startInspectorVisible(enabled = true) {
  return Boolean(enabled)
    && editorState.editing
    && editorState.draftMode === "start"
    && editorState.startInspectorOpen
    && Boolean(selectedDraftStartHold());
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

  const nextSegments = committedLineSegments();
  const nextLine = nextSegments[0]?.line ?? [];
  const nextStarts = editorState.draftStartHolds.map((hold) => serializeStartHold(hold)).filter(Boolean);
  const nextRestricted = editorState.draftRestrictedHolds.map((point) => [...point]);
  const nextRestrictedLines = completeDraftRestrictedLines();
  let changed = false;

  if (nextSegments.length > 0) {
    const primary = nextSegments[0];
    if (problem.photoId !== primary.photoId) {
      problem.photoId = primary.photoId;
      changed = true;
    }
    if (!geometryEqual(problem.line, primary.line)) {
      problem.line = primary.line.map((point) => [...point]);
      changed = true;
    }
    if (nextSegments.length > 1) {
      if (!geometryEqual(problem.segments, nextSegments)) {
        problem.segments = nextSegments.map((segment) => ({
          photoId: segment.photoId,
          line: segment.line.map((point) => [...point])
        }));
        changed = true;
      }
    } else if (problem.segments) {
      delete problem.segments;
      changed = true;
    }
  } else {
    if (!geometryEqual(problem.line, [])) {
      problem.line = [];
      changed = true;
    }
    if (problem.segments) {
      delete problem.segments;
      changed = true;
    }
  }
  if (!problem.photoId && editorState.photo?.id && problemBelongsOnPhoto(problem) && (nextLine.length > 0 || nextStarts.length > 0)) {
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

function uniquePhotoId(base, photos = editorState.boulder?.photos ?? []) {
  const photoBase = slugify(base).replace(/^new-problem$/, "photo") || "photo";
  let id = photoBase;
  let index = 2;
  while (photos.some((photo) => photo.id === id)) {
    id = `${photoBase}-${index}`;
    index += 1;
  }
  return id;
}

function contentPhotoSrc(photoId, boulder = editorState.boulder) {
  return `boulders/${boulder.id}/${slugify(photoId)}.jpg`;
}

function assetPathForPhoto(photoId, boulder = editorState.boulder) {
  return `assets/areas/${editorState.area.id}/${contentPhotoSrc(photoId, boulder)}`;
}

function readAsDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(String(reader.result ?? "")));
    reader.addEventListener("error", () => reject(reader.error ?? new Error("Could not read image")));
    reader.readAsDataURL(blob);
  });
}

async function decodeOrientedImage(file) {
  if (typeof createImageBitmap === "function") {
    try {
      const source = await createImageBitmap(file, { imageOrientation: "from-image" });
      return { source, release() { source.close?.(); } };
    } catch {
      try {
        const source = await createImageBitmap(file);
        return { source, release() { source.close?.(); } };
      } catch {
        // Fall through to an Image element when the file cannot be decoded as a bitmap.
      }
    }
  }

  const url = URL.createObjectURL(file);
  const image = new Image();
  image.src = url;
  try {
    await image.decode();
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
  return {
    source: image,
    release() {
      URL.revokeObjectURL(url);
    }
  };
}

function decodedSize(source) {
  return {
    width: source.width || source.naturalWidth || 0,
    height: source.height || source.naturalHeight || 0
  };
}

async function optimizePhotoFile(file) {
  const decoded = await decodeOrientedImage(file);
  try {
    const { width: sourceWidth, height: sourceHeight } = decodedSize(decoded.source);
    if (!sourceWidth || !sourceHeight) throw new Error("Could not read image size");

    const scale = Math.min(1, PHOTO_MAX_EDGE / Math.max(sourceWidth, sourceHeight));
    const width = Math.max(1, Math.round(sourceWidth * scale));
    const height = Math.max(1, Math.round(sourceHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) throw new Error("Could not prepare image");
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
    context.drawImage(decoded.source, 0, 0, width, height);

    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob((value) => {
        if (value) resolve(value);
        else reject(new Error("Could not encode JPEG"));
      }, "image/jpeg", PHOTO_JPEG_QUALITY);
    });
    const previewSrc = await readAsDataUrl(blob);
    return { previewSrc, width, height, bytes: blob.size };
  } finally {
    decoded.release?.();
  }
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

function looksLikeImageFile(file) {
  if (!file) return false;
  if (file.type.startsWith("image/")) return true;
  return /\.(jpe?g|png|webp|gif|heic|heif)$/i.test(file.name ?? "");
}

async function addUploadedPhoto(file) {
  if (!looksLikeImageFile(file) || !editorState.boulder) return;
  const boulder = editorState.boulder;
  const sourceProblem = selectedProblem();
  editorState.photoStatus = "Optimizing photo to 1200px JPEG…";
  editorState.photoStatusError = false;
  renderEditor();

  try {
    const optimized = await optimizePhotoFile(file);
    const baseName = file.name.replace(/\.[^.]+$/, "");
    const id = uniquePhotoId(`${boulder.id}-${baseName}`, boulder.photos ?? []);
    const photo = {
      id,
      src: contentPhotoSrc(id, boulder),
      contributionPath: assetPathForPhoto(id, boulder),
      previewSrc: optimized.previewSrc,
      caption: baseName || "Uploaded topo photo",
      sourceFileName: file.name,
      width: optimized.width,
      height: optimized.height,
      imageBytes: optimized.bytes,
      optimizedForContribution: true
    };

    boulder.photos ??= [];
    boulder.photos.push(photo);
    markBoulderDirty(boulder);
    editorState.photoStatus = `Photo ready: ${optimized.width}×${optimized.height}, ${formatBytes(optimized.bytes)}. It is included when you copy or download the contribution.`;
    editorState.photoStatusError = false;

    if (editorState.boulder === boulder) {
      commitDraftToSelectedProblem();
      editorState.photo = photo;
      const keepLinelessProblem = sourceProblem
        && editorState.selectedProblemId === sourceProblem.id
        && problemLineSegments(sourceProblem).length === 0;
      if (keepLinelessProblem) {
        retargetLinelessProblem(sourceProblem, photo.id);
        editorState.unassignedPhotoSource = null;
        editorState.selectedProblemId = sourceProblem.id;
      } else {
        editorState.unassignedPhotoSource = sourceProblem
          ? { photoId: photo.id, key: problemRockKey(sourceProblem) }
          : null;
        editorState.selectedProblemId = null;
      }
      editorState.drawing = false;
      resetDraft();
      renderEditor();
      return;
    }

    refreshExportPanel();
  } catch {
    editorState.photoStatus = "Could not read that photo. Use a JPEG, PNG, or WebP.";
    editorState.photoStatusError = true;
    renderEditor();
  }
}

function renderBoundIndexMarkers(lines) {
  if (editorState.draftMode !== "restricted-line") return "";
  const finished = lines.filter((line) => line.length > 1);
  const active = lines[activeRestrictedLineIndex()];
  const show = finished.length > 1 || (finished.length >= 1 && (active?.length ?? 0) < 2);
  if (!show) return "";
  return lines.map((line, index) => {
    if (line.length < 2) return "";
    const [x, y] = line[0];
    const selected = index === activeRestrictedLineIndex();
    return `<button class="topo-bound-index ${selected ? "active" : ""}" type="button" data-select-bound="${index}" style="left:${x}%;top:${y}%;" aria-label="Bound ${index + 1}">${index + 1}</button>`;
  }).join("");
}

function renderBoundSectionControls() {
  const lines = editorState.draftRestrictedLines;
  const active = lines.length ? activeRestrictedLineIndex() : -1;
  const chips = lines.map((line, index) => {
    if (line.length < 2 && index !== active) return "";
    const label = line.length < 2 ? "New" : `Bound ${index + 1}`;
    return `<button type="button" class="${index === active ? "active" : ""}" data-select-bound="${index}" aria-pressed="${index === active ? "true" : "false"}">${label}</button>`;
  }).join("");
  const hint = finishedRestrictedLineCount() > 0 && activeRestrictedLine().length < 2
    ? `<p class="editor-bound-hint">Click the other arete.</p>`
    : "";
  return `
    <div class="editor-bound-bar">
      <div class="editor-bound-chips" role="tablist" aria-label="Separate bounds">${chips}</div>
      <button class="editor-inspector-action" type="button" data-new-bound ${canStartNewRestrictedSection() ? "" : "disabled"}>New bound</button>
      ${hint}
    </div>
  `;
}

function renderToolButton(mode, label, title, enabled) {
  return `
    <button class="editor-tool-button ${editorState.draftMode === mode ? "active" : ""}" data-draft-mode="${mode}" title="${title}" aria-label="${title}" ${enabled ? "" : "disabled"}>
      ${EDITOR_TOOL_ICONS[mode]}
      <small>${label}</small>
    </button>
  `;
}

function drawingInspectorOpen(activeProblem) {
  const enabled = Boolean(activeProblem);
  return startInspectorVisible(enabled)
    || (enabled && (editorState.draftMode === "restricted" || editorState.draftMode === "restricted-line"));
}

function renderStartInspector() {
  const selectedStart = selectedDraftStartHold();
  const selectedStartRadius = selectedStart ? (normalizeStartHold(selectedStart.hold)?.r ?? 0) : 0;
  return `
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
  `;
}

function renderRestrictionInspector() {
  return `
    <div class="editor-inspector editor-restriction-inspector">
      ${editorState.draftMode === "restricted-line" ? renderBoundSectionControls() : ""}
      <label class="editor-inspector-label" for="restrictionNote">Off-limits note</label>
      <textarea id="restrictionNote" rows="2" placeholder="Optional">${escapeHtml(editorState.restrictionNote)}</textarea>
    </div>
  `;
}

function renderDrawingBar(activeProblem) {
  if (!drawingInspectorOpen(activeProblem)) return "";
  const showStartInspector = startInspectorVisible(Boolean(activeProblem));
  return `
    <div class="editor-drawing-bar">
      ${showStartInspector ? renderStartInspector() : renderRestrictionInspector()}
      <p class="editor-mode-hint">${editorModeHelp()}</p>
    </div>
  `;
}

function renderEditorCanvasTools(activeProblem) {
  const enabled = Boolean(activeProblem);
  const showStartInspector = startInspectorVisible(enabled);
  const startToolTitle = showStartInspector
    ? "Hide point and area controls"
    : "Place or edit start holds";
  const toolCount = currentToolPointCount();
  const clearLabel = editorState.draftMode === "start"
    ? "Clear starts"
    : editorState.draftMode === "restricted"
      ? "Clear off-limits holds"
      : editorState.draftMode === "restricted-line"
        ? "Clear boundaries"
        : editorState.lineSpan
          ? "Clear line on all photos"
          : "Clear line";

  return `
    <div class="editor-canvas-tools ${editorState.canvasToolsPosition ? "is-moved" : ""}" id="editorCanvasTools">
      ${drawingInspectorOpen(activeProblem) ? "" : `<p class="editor-mode-hint">${editorModeHelp()}</p>`}
      <div class="editor-canvas-toolbar" role="toolbar" aria-label="Topo drawing tools">
        <button class="editor-tools-drag" id="editorToolsDrag" type="button" title="Drag to move tools. Double-click to reset." aria-label="Move drawing tools">
          ${EDITOR_TOOL_ICONS.drag}
        </button>
        <div class="editor-tool-group">
          ${renderToolButton("line", "Line", "Draw or edit the problem line", enabled)}
          ${(editorState.boulder?.photos?.length ?? 0) > 1 ? `
            <button class="editor-tool-button ${editorState.lineSpan ? "active" : ""}" id="toggleLineSpan" type="button" title="Draw this line across several photos" aria-label="Draw this line across several photos" aria-pressed="${editorState.lineSpan}" ${enabled ? "" : "disabled"}>
              ${EDITOR_TOOL_ICONS.span}
              <small>Across</small>
            </button>
          ` : ""}
          ${renderToolButton("start", "Start", startToolTitle, enabled)}
          ${renderToolButton("restricted", "Off", "Mark off-limits holds", enabled)}
          ${renderToolButton("restricted-line", "Bound", "Draw off-limits sections", enabled)}
          ${renderToolButton("delete", "Erase", "Delete points", enabled)}
        </div>
        ${editorState.draftMode === "restricted-line" ? `
          <button class="editor-tool-button" type="button" data-new-bound title="Start a separate bound" aria-label="New bound" ${canStartNewRestrictedSection() ? "" : "disabled"}>
            ${EDITOR_TOOL_ICONS.plus}
            <small>New</small>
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
          <button class="editor-tool-button editor-done-button" id="finishEditing" type="button" title="${editorState.lineSpan ? "Finish this line and keep it across the photos" : "Finish this line and keep it on the photo"}" ${!enabled || !editorState.editing ? "disabled" : ""}>Done</button>
        </div>
      </div>
    </div>
  `;
}

function renderEditorFrame(stageHtml, activeProblem) {
  return `
    <div class="editor-app">
      ${renderEditorTopbar()}
      <div class="editor-workspace is-boulders">
        ${renderEditorNav()}
        <div class="editor-stage-column">
          ${stageHtml}
        </div>
        <aside class="editor-inspector">
          ${renderBoulderInspector()}
          ${renderProblemInspector(activeProblem)}
        </aside>
      </div>
      ${renderEditorOverlays()}
    </div>
  `;
}

function renderEditorPhotoPane(photo, { allProblems, activeProblem, showMarks }) {
  const selectedStart = showMarks ? selectedDraftStartHold() : null;
  const problems = (allProblems ?? []).filter((problem) => (
    (editorState.lineSpan && problem.id === editorState.selectedProblemId && (editorState.spanPhotoIds ?? []).includes(photo.id))
    || problemUsesPhoto(problem, photo.id)
    || (!problemLineSegments(problem).length && problemBelongsOnPhoto(problem, photo) && (
      !problem.photoId || problem.id === editorState.selectedProblemId
    ))
  ));
  const activeHere = Boolean(activeProblem) && problems.some((problem) => problem.id === activeProblem.id);
  const linePoints = activeHere ? (editorLineFor(activeProblem, photo.id) ?? []) : [];
  const roleFor = (problem) => editorLineRole(problem, photo.id);

  return `
    <div class="topo-span-photo ${photo.id === editorState.photo?.id ? "is-active" : ""}" data-photo-id="${escapeHtml(photo.id)}"${topoPhotoFrameStyle(photo)}>
      <img src="${escapeHtml(photoPreviewSrc(photo))}" alt="" draggable="false" decoding="async">
      <svg class="topo-overlay" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        ${problems.map((problem) => {
          const isActive = problem.id === editorState.selectedProblemId;
          const role = roleFor(problem);
          const line = isActive ? editorLineFor(problem, photo.id) : role.line;
          if (!line?.length && !isActive) return "";
          const starts = showMarks && isActive
            ? editorState.draftStartHolds
            : (showMarks && role.isStart ? (problem.startHolds ?? []) : []);
          return `
            ${renderStartAreaCircles(starts, {
              active: isActive,
              selectedIndex: isActive ? selectedStart?.index ?? null : null
            })}
            <g class="topo-line ${isActive ? "active" : ""}" data-problem-id="${problem.id}" data-photo-id="${escapeHtml(photo.id)}">
              <polyline class="topo-route" points="${pointsAttribute(line)}"></polyline>
              ${lineContinuationMarkup(line, role)}
            </g>
          `;
        }).join("")}
        ${showMarks ? editorState.draftRestrictedLines.map((line, index) => {
          if (!line.length) return "";
          const last = line[line.length - 1];
          const isCurrent = index === activeRestrictedLineIndex() && editorState.draftMode === "restricted-line";
          return `
            <g class="topo-restricted-line ${isCurrent ? "draft" : ""}">
              ${line.length > 1 ? `<polyline points="${pointsAttribute(line)}"></polyline>` : ""}
              ${isCurrent || line.length === 1 ? `<circle cx="${last[0]}" cy="${last[1]}" r="1.15"></circle>` : ""}
            </g>
          `;
        }).join("") : ""}
      </svg>
      <div class="topo-marker-layer" aria-hidden="true">
        ${problems.map((problem) => {
          const isActive = problem.id === editorState.selectedProblemId;
          const role = roleFor(problem);
          const line = isActive ? editorLineFor(problem, photo.id) : role.line;
          const starts = !isActive && showMarks && role.isStart
            ? (problem.startHolds?.length > 0 ? problem.startHolds : (line?.[0] ? [line[0]] : []))
            : [];
          const end = role.isEnd || role.index < 0 ? line?.at(-1) : line?.at(-1);
          const index = allProblems.findIndex((item) => item.id === problem.id);
          if (!end) return starts.map((point) => markerPoint(point, "start")).join("");
          const skull = role.isEnd && problemHasDangerousLanding(problem) ? landingSkullHtml() : "";
          return [
            ...starts.map((point) => markerPoint(point, "start")),
            `<span class="topo-number ${isActive ? "active" : ""}" data-problem-id="${problem.id}" style="left:${end[0]}%;top:${Math.max(4, end[1] - 3)}%;">${index + 1}${skull}</span>`
          ].join("");
        }).join("")}
        ${showMarks ? editorState.draftStartHolds.map((point, index) => `
          <button class="topo-marker start active ${normalizeStartHold(point)?.r > 0 ? "area" : ""} ${selectedStart?.index === index ? "selected" : ""} ${editorState.draftMode === "delete" ? "is-erase" : ""}" type="button" data-point-kind="start" data-point-index="${index}" data-start-index="${index}" style="left:${normalizeStartHold(point)?.x}%;top:${normalizeStartHold(point)?.y}%;">
            ${editorState.draftStartHolds.length > 1 ? `<i>${index + 1}</i>` : ""}
          </button>
        `).join("") : ""}
        ${showMarks && !editorState.draftStartHolds.length && linePoints[0] ? `
          <button class="topo-marker start implied" type="button" data-seed-start="true" style="left:${linePoints[0][0]}%;top:${linePoints[0][1]}%;" title="Set start hold" aria-label="Set start hold from the first line point"></button>
        ` : ""}
        ${showMarks && startInspectorVisible(activeHere) ? renderStartRadiusHandle(selectedStart.hold, selectedStart.index) : ""}
        ${showMarks ? editorState.draftRestrictedHolds.map((point, index) => `
          <button class="topo-marker restricted ${editorState.draftMode === "delete" ? "is-erase" : ""}" type="button" data-point-kind="restricted" data-point-index="${index}" style="left:${point[0]}%;top:${point[1]}%;" aria-label="Off-limits hold ${index + 1}"></button>
        `).join("") : ""}
        ${showMarks ? renderBoundIndexMarkers(editorState.draftRestrictedLines) : ""}
        ${activeHere ? [
          ...linePoints.map((point, index) => editorVertexMarker(point, "line", index, {
            extraClass: [
              index === 0 ? "is-origin" : "",
              index === linePoints.length - 1 ? "is-end" : ""
            ].filter(Boolean).join(" ")
          })),
          ...(showMarks ? editorState.draftRestrictedLines.flatMap((line, groupIndex) => line.map((point, index) => editorVertexMarker(point, "restricted-line", index, { groupIndex }))) : [])
        ].join("") : ""}
      </div>
      ${(editorState.spanPhotoIds ?? []).length > 1 ? `<button class="topo-span-remove" type="button" data-span-remove="${escapeHtml(photo.id)}" aria-label="Remove photo from this line" title="Remove from this line">×</button>` : ""}
      <span class="topo-span-label">${(editorState.boulder?.photos ?? []).findIndex((item) => item.id === photo.id) + 1}</span>
    </div>
  `;
}

function renderEditor() {
  const savedScroll = captureEditorScroll();
  if (!editorState.area) {
    app.innerHTML = `<section class="editor-card editor-load-error"><h2>Editor target not found</h2><p class="summary">The area list did not load. Reload the editor from the site.</p></section>`;
    return;
  }

  if (editorState.workspace === "area") {
    app.innerHTML = `
      <div class="editor-app">
        ${renderEditorTopbar()}
        <div class="editor-workspace is-area">
          ${renderAreaPage()}
        </div>
        ${renderEditorOverlays()}
      </div>
    `;
    bindEditorEvents();
    initEditorAreaMap();
    restoreEditorScroll(savedScroll);
    finishEditorRender();
    rememberEditorRenderKey();
    return;
  }

  if (!editorState.boulder) {
    app.innerHTML = renderEditorFrame(renderEmptyStage(), null);
    bindEditorEvents();
    restoreEditorScroll(savedScroll);
    finishEditorRender();
    rememberEditorRenderKey();
    return;
  }

  const allProblems = editorState.boulder.problems ?? [];
  if (editorState.lineSpan) {
    editorState.spanPhotoIds = orderPhotoIds(editorState.spanPhotoIds ?? []);
    if (editorState.spanPhotoIds.length < 2) editorState.lineSpan = false;
    else if (!editorState.spanPhotoIds.includes(editorState.photo?.id)) {
      editorState.photo = editorState.boulder.photos?.find((photo) => photo.id === editorState.spanPhotoIds[0]) ?? editorState.photo;
    }
  }
  const problemsOnThisPhoto = editorState.photo
    ? allProblems.filter((problem) => problemUsesPhoto(problem, editorState.photo.id))
    : [];
  const editableOnPhoto = editorState.photo
    ? allProblems.filter((problem) => problemIsEditableOnPhoto(problem))
    : [];
  editorState.selectedProblemId ??= problemsOnThisPhoto[0]?.id ?? editableOnPhoto[0]?.id ?? allProblems[0]?.id ?? null;
  ensureDraftHydrated();
  const activeProblem = allProblems.find((problem) => problem.id === editorState.selectedProblemId) ?? null;
  const photoActiveProblem = problemIsEditableOnPhoto(activeProblem) ? activeProblem : null;
  const photoProblems = editorState.photo
    ? allProblems.filter((problem) => (
        problemUsesPhoto(problem, editorState.photo.id)
        || (photoActiveProblem && problem.id === photoActiveProblem.id)
      ))
    : [];
  editorState.drawing = Boolean(photoActiveProblem) && editorState.editing;
  const selectedStart = selectedDraftStartHold();
  const editableLinePoints = photoActiveProblem ? editorLineFor(activeProblem, editorState.photo?.id) : [];
  const showPhotoMarks = !photoActiveProblem || !editorLineRole(photoActiveProblem, editorState.photo?.id).continuesBefore;
  const editableRestrictedPoints = photoActiveProblem && showPhotoMarks ? editorState.draftRestrictedHolds : [];
  const editableRestrictedLines = photoActiveProblem && showPhotoMarks ? editorState.draftRestrictedLines : [];
  if (!editorState.restrictionNote) editorState.restrictionNote = activeProblem?.restrictionNote ?? "";
  const spanPhotos = editorState.lineSpan
    ? (editorState.boulder.photos ?? []).filter((photo) => editorState.spanPhotoIds.includes(photo.id))
    : [];

  const drawingBar = renderDrawingBar(photoActiveProblem);
  const stageHead = `
    <div class="editor-stage-head">
      <h2>${escapeHtml(editorState.boulder.nameJa || editorState.boulder.id)}<span>${escapeHtml(editorState.boulder.nameEn || "")}</span></h2>
      <label class="secondary-action photo-upload-button" for="photoUploadHeader">Add photo</label>
      <input class="visually-hidden" id="photoUploadHeader" type="file" accept="image/*">
    </div>
    <div class="editor-photo-stack">`;

  app.innerHTML = renderEditorFrame(`
          ${stageHead}
          ${editorState.photoStatus ? `<p class="editor-photo-status${editorState.photoStatusError ? " is-error" : ""}">${escapeHtml(editorState.photoStatus)}</p>` : ""}
          ${spanPhotos.length > 1 ? `
            ${drawingBar}
            <div class="topo-stage is-span ${editorState.drawing ? "drawing" : ""} mode-${editorState.draftMode}" id="topoStage">
              <div class="topo-span-bar">
                <p>Draw from the start toward the topout. The start can be on a later photo, and the line can run back to an earlier one.</p>
                <div class="topo-span-actions">
                  <button id="reverseLineDirection" type="button" ${editorState.draftSegments.filter((segment) => segment.line.length).length > 1 ? "" : "disabled"} title="Make the line start on the other photo">Reverse</button>
                  <button id="spanAddPhoto" type="button" ${nextSpanPhotoId() ? "" : "disabled"}>Add photo</button>
                </div>
              </div>
              <div class="topo-span-scroll">
                <div class="topo-span-row">
                  ${spanPhotos.map((photo) => renderEditorPhotoPane(photo, {
                    allProblems,
                    activeProblem: photoActiveProblem,
                    showMarks: lineStartPhotoId() ? photo.id === lineStartPhotoId() : photo.id === editorState.photo?.id
                  })).join("")}
                </div>
              </div>
              ${renderEditorCanvasTools(photoActiveProblem)}
            </div>
          ` : editorState.photo ? `
            ${drawingBar}
            <div class="topo-stage ${editorState.drawing ? "drawing" : ""} mode-${editorState.draftMode}" id="topoStage"${topoPhotoFrameStyle(editorState.photo)}>
              <img src="${escapeHtml(selectedPhotoPreviewSrc())}" alt="${escapeHtml(editorState.boulder.nameJa)} topo photo" decoding="async" fetchpriority="high">
              <svg class="topo-overlay" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="Boulder problem lines">
                ${photoProblems.map((problem) => {
                  const isActive = problem.id === editorState.selectedProblemId;
                  const role = editorLineRole(problem, editorState.photo.id);
                  const line = isActive ? editableLinePoints : role.line;
                  const starts = isActive
                    ? (showPhotoMarks ? editorState.draftStartHolds : [])
                    : (role.isStart && problem.startHolds?.length > 0 ? problem.startHolds : []);
                  return `
                    ${renderStartAreaCircles(starts, {
                      active: isActive,
                      selectedIndex: isActive ? selectedStart?.index ?? null : null
                    })}
                    <g class="topo-line ${isActive ? "active" : ""}" data-problem-id="${problem.id}">
                      <polyline class="topo-route" points="${pointsAttribute(line)}"></polyline>
                      ${lineContinuationMarkup(line, role)}
                    </g>
                  `;
                }).join("")}
                ${editableRestrictedLines.map((line, index) => {
                  if (!line.length) return "";
                  const last = line[line.length - 1];
                  const isCurrent = index === activeRestrictedLineIndex() && editorState.draftMode === "restricted-line";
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
                  const role = editorLineRole(problem, editorState.photo.id);
                  const line = isActive ? editableLinePoints : role.line;
                  const starts = isActive
                    ? []
                    : (role.isStart ? (problem.startHolds?.length > 0 ? problem.startHolds : (line?.[0] ? [line[0]] : [])) : []);
                  const end = line?.at(-1);
                  const index = allProblems.findIndex((item) => item.id === problem.id);
                  const skull = (role.isEnd || role.index < 0) && problemHasDangerousLanding(problem) ? landingSkullHtml() : "";
                  return [
                    ...starts.map((point) => markerPoint(point, `start ${isActive ? "active" : ""}`)),
                    end ? `<span class="topo-number ${isActive ? "active" : ""}" data-problem-id="${problem.id}" style="left:${end[0]}%;top:${Math.max(4, end[1] - 3)}%;">${index + 1}${skull}</span>` : ""
                  ].join("");
                }).join("")}
                ${showPhotoMarks ? editorState.draftStartHolds.map((point, index) => `
                  <button class="topo-marker start active ${normalizeStartHold(point)?.r > 0 ? "area" : ""} ${selectedStart?.index === index ? "selected" : ""} ${editorState.draftMode === "delete" ? "is-erase" : ""}" type="button" data-point-kind="start" data-point-index="${index}" data-start-index="${index}" style="left:${normalizeStartHold(point)?.x}%;top:${normalizeStartHold(point)?.y}%;">
                    ${editorState.draftStartHolds.length > 1 ? `<i>${index + 1}</i>` : ""}
                  </button>
                `).join("") : ""}
                ${showPhotoMarks && !editorState.draftStartHolds.length && editableLinePoints[0] && (editorLineRole(activeProblem, editorState.photo.id).isStart || editorLineRole(activeProblem, editorState.photo.id).index < 0) ? `
                  <button class="topo-marker start implied" type="button" data-seed-start="true" style="left:${editableLinePoints[0][0]}%;top:${editableLinePoints[0][1]}%;" title="Set start hold" aria-label="Set start hold from the first line point"></button>
                ` : ""}
                ${showPhotoMarks && startInspectorVisible(photoActiveProblem) ? renderStartRadiusHandle(selectedStart.hold, selectedStart.index) : ""}
                ${editableRestrictedPoints.map((point, index) => `
                  <button class="topo-marker restricted ${editorState.draftMode === "delete" ? "is-erase" : ""}" type="button" data-point-kind="restricted" data-point-index="${index}" style="left:${point[0]}%;top:${point[1]}%;" aria-label="Off-limits hold ${index + 1}"></button>
                `).join("")}
                ${renderBoundIndexMarkers(editableRestrictedLines)}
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
  `, activeProblem);

  bindEditorEvents();
  applyCanvasToolsPosition();
  initEditorBoulderMap();
  restoreEditorScroll(savedScroll);
  scrollEditorProblemIntoView();
  finishEditorRender();
  rememberEditorRenderKey();
}

function syncEditorUrl() {
  const params = new URLSearchParams();
  if (editorState.area?.id) params.set("area", editorState.area.id);
  if (editorState.workspace === "area") params.set("mode", "area");
  if (editorState.boulder?.id) params.set("boulder", editorState.boulder.id);
  if (editorState.photo?.id) params.set("photo", editorState.photo.id);
  const next = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState(null, "", next);
}

function assignEditorBoulder(boulder, { sameArea = true, photoId = null } = {}) {
  const previousPhotoId = photoId ?? (sameArea ? editorState.photo?.id : null);
  editorState.boulder = boulder ?? null;
  editorState.photoStatus = "";
  editorState.photoStatusError = false;
  editorState.unassignedPhotoSource = null;
  editorState.photo = boulder?.photos?.find((photo) => photo.id === previousPhotoId) ?? boulder?.photos?.[0] ?? null;
  editorState.selectedProblemId = null;
  editorState.drawing = false;
  editorState.problemQuery = "";
  editorState.lineSpan = false;
  editorState.spanPhotoIds = [];
  editorState.spanDismissedProblemId = null;
  resetDraft();
}

function selectEditorArea(areaId) {
  const area = editorState.areas?.find((item) => item.id === areaId);
  if (!area) return;
  if (area === editorState.area) {
    renderEditor();
    return;
  }
  commitDraftToSelectedProblem();
  editorState.area = area;
  editorState.placeTarget = { kind: "area" };
  editorState.mapLayer = "area";
  editorAreaMapView = null;
  editorState.boulderQuery = "";
  editorState.placeQuery = "";
  editorBoulderMapView = null;
  assignEditorBoulder(editableBoulders(area)[0] ?? null, { sameArea: false });
  syncEditorUrl();
  renderEditor();
}

function selectEditorBoulder(boulderId, areaId = editorState.area?.id) {
  const area = editorState.areas?.find((item) => item.id === areaId) ?? editorState.area;
  const nextBoulder = area?.boulders?.find((boulder) => boulder.id === boulderId);
  if (!area || !nextBoulder || isProblemListBoulder(nextBoulder)) return;
  if (nextBoulder === editorState.boulder) {
    if (editorState.workspace !== "boulders") {
      commitDraftToSelectedProblem();
      editorState.workspace = "boulders";
      editorState.placeQuery = "";
      syncEditorUrl();
      renderEditor();
    }
    return;
  }

  commitDraftToSelectedProblem();
  editorState.workspace = "boulders";
  const sameArea = area === editorState.area;
  if (!sameArea) {
    editorState.boulderQuery = "";
    editorBoulderMapView = null;
  }
  editorState.area = area;
  editorState.placeQuery = "";
  assignEditorBoulder(nextBoulder, { sameArea });
  syncEditorUrl();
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
  editableBoulders().forEach((boulder) => {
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

function facilityMarkerIcon(label, className) {
  return window.L.divIcon({
    className: `editor-facility-marker ${className}`,
    html: `<span>${label}</span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14]
  });
}

function setFacilityCoordinates(kind, index, lat, lng) {
  const area = editorState.area;
  if (!area) return;
  const coordinates = {
    lat: roundCoordinate(lat),
    lng: roundCoordinate(lng)
  };
  if (coordinates.lat === null || coordinates.lng === null) return;

  if (kind === "parking") {
    const lot = area.parkingLots?.[index];
    if (!lot) return;
    lot.coordinates = coordinates;
  } else if (kind === "washroom") {
    const room = area.washrooms?.[index];
    if (!room) return;
    room.coordinates = coordinates;
  } else {
    area.coordinates = coordinates;
  }

  markAreaDirty(area);
  const key = kind === "area" ? "area" : `${kind}:${index}`;
  const marker = editorFacilityMarkers.get(key);
  if (!marker) {
    window.setTimeout(() => renderEditor(), 0);
    return;
  }

  marker.setLatLng([coordinates.lat, coordinates.lng]);
  app.querySelectorAll(`[data-coord="${key}"]`).forEach((input) => {
    if (document.activeElement === input) return;
    input.value = input.dataset.coordPart === "lat" ? coordinates.lat : coordinates.lng;
  });
  refreshExportPanel();
}

function setMapLayer(kind) {
  const next = kind === "parking" || kind === "washroom" ? kind : "area";
  const area = editorState.area;
  editorState.mapLayer = next;
  if (next === "area") {
    editorState.placeTarget = { kind: "area" };
  } else {
    const items = next === "parking" ? area?.parkingLots : area?.washrooms;
    const current = editorState.placeTarget;
    const keep = current?.kind === next && items?.[current.index];
    editorState.placeTarget = keep
      ? current
      : { kind: next, index: items?.length ? 0 : null };
  }
  renderEditor();
}

function setPlaceTarget(token) {
  const [kind, indexText] = String(token ?? "area").split(":");
  const next = kind === "parking" || kind === "washroom"
    ? { kind, index: Number(indexText) }
    : { kind: "area" };
  editorState.mapLayer = next.kind === "parking" || next.kind === "washroom" ? next.kind : "area";
  const current = editorState.placeTarget ?? { kind: "area" };
  if (current.kind === next.kind && current.index === next.index) return;
  editorState.placeTarget = next;
  window.setTimeout(() => renderEditor(), 0);
}

function addParkingLot() {
  const area = editorState.area;
  if (!area) return;
  area.parkingLots ??= [];
  const coordinates = area.coordinates
    ? { lat: area.coordinates.lat, lng: area.coordinates.lng }
    : undefined;
  area.parkingLots.push({
    name: "New parking",
    type: "unknown",
    capacity: "",
    ...(coordinates ? { coordinates } : {}),
    googleMapsUrl: "",
    notes: "",
    notesJa: ""
  });
  editorState.mapLayer = "parking";
  editorState.placeTarget = { kind: "parking", index: area.parkingLots.length - 1 };
  markAreaDirty(area);
  editorState.pendingFocus = `[data-parking-index="${area.parkingLots.length - 1}"][data-parking-field="name"]`;
  renderEditor();
}

function addWashroom() {
  const area = editorState.area;
  if (!area) return;
  area.washrooms ??= [];
  const coordinates = area.coordinates
    ? { lat: area.coordinates.lat, lng: area.coordinates.lng }
    : undefined;
  area.washrooms.push({
    name: "New washroom",
    ...(coordinates ? { coordinates } : {}),
    googleMapsUrl: "",
    notes: "",
    notesJa: ""
  });
  editorState.mapLayer = "washroom";
  editorState.placeTarget = { kind: "washroom", index: area.washrooms.length - 1 };
  markAreaDirty(area);
  editorState.pendingFocus = `[data-washroom-index="${area.washrooms.length - 1}"][data-washroom-field="name"]`;
  renderEditor();
}

function removeParkingLot(index) {
  const lots = editorState.area?.parkingLots;
  if (!lots?.[index]) return;
  const name = lots[index].name || "this parking lot";
  if (!window.confirm(`Remove ${name}?`)) return;
  lots.splice(index, 1);
  editorState.mapLayer = "parking";
  editorState.placeTarget = lots.length
    ? { kind: "parking", index: Math.min(index, lots.length - 1) }
    : { kind: "parking", index: null };
  markAreaDirty();
  renderEditor();
}

function removeWashroom(index) {
  const rooms = editorState.area?.washrooms;
  if (!rooms?.[index]) return;
  const name = rooms[index].name || "this washroom";
  if (!window.confirm(`Remove ${name}?`)) return;
  rooms.splice(index, 1);
  editorState.mapLayer = "washroom";
  editorState.placeTarget = rooms.length
    ? { kind: "washroom", index: Math.min(index, rooms.length - 1) }
    : { kind: "washroom", index: null };
  markAreaDirty();
  renderEditor();
}

function writeFacilityField(record, field, input) {
  if (field === "notes") {
    record.notes = input.value;
    record.notesEn = input.value;
    return;
  }
  if (field === "name") {
    record.name = input.value;
    record.nameEn = input.value;
    return;
  }
  if (field === "capacity") {
    const trimmed = input.value.trim();
    record.capacity = trimmed === "" ? "" : (Number.isFinite(Number(trimmed)) ? Number(trimmed) : input.value);
    return;
  }
  record[field] = input.value;
}

function refreshFacilityLabels() {
  const area = editorState.area;
  if (!area) return;
  app.querySelectorAll(".editor-facility-row[data-place-target]").forEach((button) => {
    const [kind, indexText] = button.dataset.placeTarget.split(":");
    const index = Number(indexText);
    const record = kind === "parking" ? area.parkingLots?.[index] : area.washrooms?.[index];
    if (!record) return;
    const title = button.querySelector("strong");
    if (title) title.textContent = record.name || (kind === "parking" ? "Parking" : "Toilet");
    const meta = button.querySelector(".editor-facility-meta");
    if (!meta) return;
    if (!record.coordinates) meta.textContent = "No pin";
    else if (kind === "parking") meta.textContent = parkingTypeLabel(record.type);
    else meta.textContent = "Pinned";
  });
  const caption = app.querySelector(".editor-map-caption strong");
  if (caption) caption.textContent = placeTargetLabel();
  const heading = app.querySelector(".editor-facility-editor h3");
  const target = editorState.placeTarget ?? { kind: "area" };
  const record = target.kind === "parking"
    ? area.parkingLots?.[target.index]
    : target.kind === "washroom" ? area.washrooms?.[target.index] : null;
  if (heading && record) heading.textContent = record.name || heading.textContent;
}

function applyAreaInput(input) {
  const area = editorState.area;
  if (!area) return;

  if (input.dataset.coord) {
    const [kind, indexText] = input.dataset.coord.split(":");
    const key = input.dataset.coord;
    const lat = app.querySelector(`[data-coord="${key}"][data-coord-part="lat"]`)?.value;
    const lng = app.querySelector(`[data-coord="${key}"][data-coord-part="lng"]`)?.value;
    setFacilityCoordinates(kind === "parking" || kind === "washroom" ? kind : "area", Number(indexText), lat, lng);
    return;
  }

  if (input.dataset.areaField) {
    const field = input.dataset.areaField;
    if (field === "approachMinutes") {
      const value = input.value.trim();
      if (value === "" || Number.isNaN(Number(value))) delete area.approachMinutes;
      else area.approachMinutes = Number(value);
    } else if (field === "toilets") {
      area.toilets = input.checked;
    } else if (field === "accessNote") {
      area.accessNote = input.value;
      area.accessNoteEn = input.value;
    } else {
      area[field] = input.value;
    }
  } else if (input.dataset.parkingField) {
    const lot = area.parkingLots?.[Number(input.dataset.parkingIndex)];
    if (!lot) return;
    writeFacilityField(lot, input.dataset.parkingField, input);
  } else if (input.dataset.washroomField) {
    const room = area.washrooms?.[Number(input.dataset.washroomIndex)];
    if (!room) return;
    writeFacilityField(room, input.dataset.washroomField, input);
  } else {
    return;
  }

  markAreaDirty(area);
  if (input.dataset.areaField === "toilets") renderEditor();
  else {
    if (input.dataset.parkingField === "name" || input.dataset.parkingField === "type" || input.dataset.washroomField === "name") refreshFacilityLabels();
    refreshExportPanel();
  }
}

function bindAreaEditor() {
  const page = app.querySelector("#editorAreaPage");
  if (!page) return;

  page.addEventListener("click", (event) => {
    const layerButton = event.target.closest("[data-map-layer]");
    if (layerButton) {
      setMapLayer(layerButton.dataset.mapLayer);
      return;
    }
    const target = event.target.closest("[data-place-target]");
    if (target) {
      setPlaceTarget(target.dataset.placeTarget);
      return;
    }
    if (event.target.closest("[data-add-parking]")) {
      addParkingLot();
      return;
    }
    if (event.target.closest("[data-add-washroom]")) {
      addWashroom();
      return;
    }
    const removeParking = event.target.closest("[data-remove-parking]");
    if (removeParking) {
      removeParkingLot(Number(removeParking.dataset.removeParking));
      return;
    }
    const removeWashroomButton = event.target.closest("[data-remove-washroom]");
    if (removeWashroomButton) removeWashroom(Number(removeWashroomButton.dataset.removeWashroom));
  });

  page.addEventListener("input", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement || input instanceof HTMLSelectElement)) return;
    if (input instanceof HTMLInputElement && input.type === "checkbox") return;
    applyAreaInput(input);
  });

  page.addEventListener("change", (event) => {
    const input = event.target;
    if (input instanceof HTMLInputElement && input.type === "checkbox") applyAreaInput(input);
  });
}

function initEditorAreaMap() {
  const container = app.querySelector("#editorAreaMap");
  if (!container || !editorState.area) return;

  if (editorBoulderMapInstance) {
    editorBoulderMapInstance.remove();
    editorBoulderMapInstance = null;
    editorBoulderMarkers = new Map();
  }
  editorFacilityMarkers = new Map();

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
  const addMarker = (key, latLng, label, className, kind, index) => {
    if (!latLng || !Number.isFinite(Number(latLng[0])) || !Number.isFinite(Number(latLng[1]))) return;
    bounds.push(latLng);
    const active = placeTargetMatches(kind, index);
    const marker = window.L.marker(latLng, {
      draggable: true,
      icon: facilityMarkerIcon(label, `${className}${active ? " active" : ""}`),
      zIndexOffset: active ? 400 : 0
    });
    marker.on("dragstart", () => {
      ignoreMapClickUntil = Date.now() + 400;
    });
    marker.on("click", () => {
      if (Date.now() < ignoreMapClickUntil) return;
      ignoreMapClickUntil = Date.now() + 300;
      setPlaceTarget(kind === "area" ? "area" : `${kind}:${index}`);
    });
    marker.on("dragend", () => {
      ignoreMapClickUntil = Date.now() + 400;
      const position = marker.getLatLng();
      setFacilityCoordinates(kind, index, position.lat, position.lng);
    });
    marker.addTo(map);
    editorFacilityMarkers.set(key, marker);
  };

  const area = editorState.area;
  const layer = mapLayer();
  const markerLabel = (kind, index) => {
    if (kind === "area") return "A";
    if (kind === layer) return String(index + 1);
    return kind === "parking" ? "P" : "T";
  };
  const markerClass = (kind) => {
    const base = kind === "area" ? "is-area" : kind === "parking" ? "is-parking" : "is-washroom";
    return `${base}${kind === layer ? "" : " is-muted"}`;
  };
  if (area.coordinates) {
    addMarker("area", [Number(area.coordinates.lat), Number(area.coordinates.lng)], markerLabel("area"), markerClass("area"), "area");
  }
  (area.parkingLots ?? []).forEach((lot, index) => {
    if (!lot?.coordinates) return;
    addMarker(`parking:${index}`, [Number(lot.coordinates.lat), Number(lot.coordinates.lng)], markerLabel("parking", index), markerClass("parking"), "parking", index);
  });
  (area.washrooms ?? []).forEach((room, index) => {
    if (!room?.coordinates) return;
    addMarker(`washroom:${index}`, [Number(room.coordinates.lat), Number(room.coordinates.lng)], markerLabel("washroom", index), markerClass("washroom"), "washroom", index);
  });

  map.on("click", (event) => {
    if (Date.now() < ignoreMapClickUntil) return;
    const target = editorState.placeTarget ?? { kind: "area" };
    setFacilityCoordinates(target.kind, target.index, event.latlng.lat, event.latlng.lng);
  });

  if (editorAreaMapView) {
    map.setView(editorAreaMapView.center, editorAreaMapView.zoom);
  } else if (bounds.length > 1) {
    map.fitBounds(bounds, { padding: [28, 28], maxZoom: 17 });
  } else if (bounds.length === 1) {
    map.setView(bounds[0], 16);
  } else {
    map.setView([36.2, 138.2], 5);
  }

  map.on("moveend", () => {
    const center = map.getCenter();
    editorAreaMapView = { center: [center.lat, center.lng], zoom: map.getZoom() };
  });

  setTimeout(() => map.invalidateSize(), 0);
}

function refreshActiveGeometry() {
  const pane = editorState.photo?.id
    ? app.querySelector(`.topo-span-photo[data-photo-id="${CSS.escape(editorState.photo.id)}"]`)
    : null;
  const root = pane || app;
  const line = root.querySelector(".topo-line.active polyline.topo-route") ?? root.querySelector(".topo-line.active polyline");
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
  const pane = marker.closest(".topo-span-photo");
  const stage = pane || app.querySelector("#topoStage");
  if (!stage) return;
  if (pane?.dataset.photoId) focusSpanPhoto(pane.dataset.photoId);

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

  const boundLine = kind === "restricted-line" ? editorState.draftRestrictedLines[groupIndex] : null;
  const boundDoubleClick = Boolean(
    boundLine
    && editorState.draftMode === "restricted-line"
    && index === boundLine.length - 1
    && boundLine.length >= 2
    && lastRestrictedLineClick
    && Date.now() - lastRestrictedLineClick.at <= RESTRICTED_SECTION_DOUBLE_CLICK_MS
  );
  let switchedBound = false;
  if (kind === "restricted-line" && editorState.draftMode === "restricted-line" && editorState.activeRestrictedLine !== groupIndex) {
    editorState.activeRestrictedLine = groupIndex;
    switchedBound = true;
  }

  let toggleStartInspector = false;
  if (kind === "start") {
    toggleStartInspector = editorState.draftMode === "start"
      && editorState.editing
      && editorState.startInspectorOpen
      && editorState.selectedStartHoldIndex === index;
    editorState.draftMode = "start";
    editorState.editing = true;
    editorState.drawing = true;
    editorState.selectedStartHoldIndex = index;
    editorState.startInspectorOpen = true;
  }

  const origin = pointFromStageEvent(event, stage);
  if (!origin) return;
  const lineOriginFollowsStarts = kind === "line" && index === 0 && lineOriginFollowsStartHolds();
  const startHoldSnapshot = lineOriginFollowsStarts
    ? editorState.draftStartHolds.map((hold) => normalizeStartHold(hold)).filter(Boolean)
    : [];
  const startOrigin = lineOriginFollowsStarts ? startHoldLineOrigin() : null;
  let dragged = false;

  const onMove = (moveEvent) => {
    const point = pointFromStageEvent(moveEvent, stage);
    if (!point) return;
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
    if (boundDoubleClick && !dragged) {
      ignorePhotoClickUntil = Date.now() + 350;
      editorState.activeRestrictedLine = groupIndex;
      startNewRestrictedSection();
      renderEditor();
      return;
    }
    if (switchedBound) pruneRestrictedLines();
    if (dragged) {
      ignorePhotoClickUntil = Date.now() + 250;
      commitDraftToSelectedProblem();
    } else if (toggleStartInspector) {
      editorState.startInspectorOpen = false;
    }
    if (dragged || kind === "start" || switchedBound) renderEditor();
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

  app.querySelectorAll("[data-new-boulder]").forEach((button) => {
    button.addEventListener("click", createNewBoulder);
  });

  app.querySelector("#areaSelect")?.addEventListener("change", (event) => {
    selectEditorArea(event.target.value);
  });

  app.querySelectorAll("[data-workspace]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = button.dataset.workspace === "area" ? "area" : "boulders";
      if (next === editorState.workspace) return;
      commitDraftToSelectedProblem();
      editorState.workspace = next;
      syncEditorUrl();
      renderEditor();
    });
  });

  app.querySelectorAll("[data-select-area]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.hasAttribute("data-open-area")) {
        editorState.workspace = "area";
        editorState.exportOpen = false;
      }
      selectEditorArea(button.dataset.selectArea);
    });
  });

  const placeSearch = app.querySelector("#placeSearch");
  placeSearch?.addEventListener("input", (event) => {
    editorState.placeQuery = event.target.value;
    renderPlaceResults();
  });
  placeSearch?.addEventListener("focus", () => renderPlaceResults());
  placeSearch?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    const first = app.querySelector("#placeResults [data-place-area]");
    if (!first) return;
    event.preventDefault();
    editorState.placeQuery = "";
    if (first.dataset.placeBoulder) selectEditorBoulder(first.dataset.placeBoulder, first.dataset.placeArea);
    else selectEditorArea(first.dataset.placeArea);
  });
  app.querySelector("#placeResults")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-place-area]");
    if (!button) return;
    editorState.placeQuery = "";
    if (button.dataset.placeBoulder) selectEditorBoulder(button.dataset.placeBoulder, button.dataset.placeArea);
    else selectEditorArea(button.dataset.placeArea);
  });

  app.querySelector("#editorGuide")?.addEventListener("click", () => {
    editorState.exportOpen = false;
    editorState.guideOpen = true;
    renderEditor();
  });
  app.querySelector("#closeGuide")?.addEventListener("click", () => {
    editorState.guideOpen = false;
    renderEditor();
  });
  app.querySelector("#editorGuideBackdrop")?.addEventListener("click", (event) => {
    if (event.target !== event.currentTarget) return;
    editorState.guideOpen = false;
    renderEditor();
  });
  app.querySelector("#editorDirtyChip")?.addEventListener("click", () => {
    if (pendingEditCount() > 0) editorState.jsonScope = "updated";
    editorState.guideOpen = false;
    editorState.exportOpen = true;
    renderEditor();
  });
  app.querySelector("#closeExport")?.addEventListener("click", () => {
    editorState.exportOpen = false;
    renderEditor();
  });
  app.querySelector("#editorExportBackdrop")?.addEventListener("click", (event) => {
    if (event.target !== event.currentTarget) return;
    editorState.exportOpen = false;
    renderEditor();
  });

  app.querySelector("#boulderSearch")?.addEventListener("input", (event) => {
    editorState.boulderQuery = event.target.value;
    app.querySelectorAll(".editor-boulder-list li").forEach((row) => {
      const id = row.querySelector("[data-select-boulder]")?.dataset.selectBoulder;
      const boulder = editorState.area?.boulders?.find((item) => item.id === id);
      row.hidden = !boulderMatchesQuery(boulder);
    });
  });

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

  app.querySelectorAll("[data-select-boulder]").forEach((button) => {
    button.addEventListener("click", () => {
      selectEditorBoulder(button.dataset.selectBoulder);
    });
  });

  app.querySelector("#boulderDangerousLanding")?.addEventListener("change", (event) => {
    if (!editorState.boulder) return;
    if (event.target.checked) editorState.boulder.dangerousLanding = true;
    else delete editorState.boulder.dangerousLanding;
    markBoulderDirty();
    renderEditor();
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
      input.value = "";
    });
  });

  app.querySelector("#photoUploadHeader")?.addEventListener("change", (event) => {
    addUploadedPhoto(event.target.files?.[0]);
    event.target.value = "";
  });

  app.querySelectorAll("[data-remove-photo]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      removeEditorPhoto(button.dataset.removePhoto);
    });
  });

  app.querySelectorAll(".photo-tab").forEach((button) => {
    button.addEventListener("click", () => {
      if (suppressPhotoTabClick) {
        suppressPhotoTabClick = false;
        return;
      }
      const scrollTops = [".editor-stage-column", ".editor-nav", ".editor-inspector"].map((selector) => {
        const element = app.querySelector(selector);
        return [selector, element?.scrollTop ?? 0];
      });
      commitDraftToSelectedProblem();
      const previousPhotoId = editorState.photo?.id ?? "";
      const photo = editorState.boulder.photos.find((item) => item.id === button.dataset.photoId) ?? editorState.photo;
      editorState.photo = photo;
      const problem = selectedProblem();
      if (editorState.lineSpan && problem && photo?.id) {
        if (!(editorState.spanPhotoIds ?? []).includes(photo.id)) {
          editorState.spanPhotoIds = orderPhotoIds([...(editorState.spanPhotoIds ?? []), photo.id]);
        }
      } else if (problem && photo?.id && photo.id !== previousPhotoId && problemLineSegments(problem).length === 0) {
        retargetLinelessProblem(problem, photo.id);
      } else if (problem && !problemBelongsOnPhoto(problem, photo)) {
        editorState.selectedProblemId = null;
        editorState.lineSpan = false;
        editorState.spanPhotoIds = [];
      }
      resetDraft();
      syncEditorUrl();
      renderEditor();
      scrollTops.forEach(([selector, top]) => {
        const element = app.querySelector(selector);
        if (element) element.scrollTop = top;
      });
    });
  });

  bindPhotoTabReorder();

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
    const count = app.querySelector(".editor-nav-problems .editor-problem-search span:last-child");
    const total = editorState.boulder?.problems?.length ?? 0;
    if (count) count.textContent = `${visible}/${total}`;
    let catalogVisible = 0;
    app.querySelectorAll(".problem-add").forEach((button) => {
      const source = editorState.area?.boulders?.find((boulder) => boulder.id === button.dataset.addBoulder);
      const problem = source?.problems?.find((item) => item.id === button.dataset.addProblem);
      const match = Boolean(problem) && showCatalogProblem({ problem, boulder: source }, query);
      button.hidden = !match;
      if (match) catalogVisible += 1;
    });
    const catalog = app.querySelector("#problemCatalog");
    if (catalog) {
      catalog.hidden = catalogVisible === 0;
      const details = catalog.closest("details");
      if (details && catalogVisible > 0) details.open = true;
    }
    const empty = app.querySelector("#problemSearchEmpty");
    if (empty) empty.hidden = visible !== 0 || catalogVisible !== 0 || !String(query ?? "").trim();
  });

  app.querySelectorAll(".problem-add").forEach((button) => {
    button.addEventListener("click", () => {
      addAreaProblemToBoulder(button.dataset.addBoulder, button.dataset.addProblem);
    });
  });

  app.querySelectorAll(".problem-select").forEach((button) => {
    button.addEventListener("click", () => {
      commitDraftToSelectedProblem();
      const problem = editorState.boulder.problems.find((item) => item.id === button.dataset.problemId);
      editorState.selectedProblemId = problem?.id ?? null;
      editorState.editing = true;
      adoptSpanForProblem(problem);
      syncPhotoForProblem(problem);
      resetDraft();
      renderEditor();
    });
  });

  app.querySelectorAll("[data-new-problem]").forEach((button) => {
    button.addEventListener("click", () => {
    if (!editorState.boulder) return;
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
      photoId: editorState.photo?.id ?? "",
      line: [],
      startHolds: [],
      restrictedHolds: [],
      restrictedLines: [],
      restrictionNote: ""
    };

    editorState.boulder.problems.push(problem);
    editorState.selectedProblemId = problem.id;
    editorState.editing = true;
    editorState.lineSpan = false;
    editorState.spanPhotoIds = [];
    editorState.spanDismissedProblemId = null;
    editorState.pendingFocus = "#problemNameJa";
    markBoulderDirty();
    resetDraft();
    renderEditor();
    });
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

  app.querySelector("#problemDangerousLanding")?.addEventListener("change", (event) => {
    const problem = selectedProblem();
    if (!problem) return;
    if (event.target.checked) problem.dangerousLanding = true;
    else delete problem.dangerousLanding;
    markBoulderDirty();
    renderEditor();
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
      const mode = button.dataset.draftMode;
      if (mode === "start" && startInspectorVisible()) {
        editorState.startInspectorOpen = false;
        renderEditor();
        return;
      }
      editorState.draftMode = mode;
      editorState.editing = true;
      editorState.drawing = true;
      lastRestrictedLineClick = null;
      if (mode === "start") {
        editorState.startInspectorOpen = true;
        ensureDraftStartHolds();
        editorState.selectedStartHoldIndex = editorState.draftStartHolds.length
          ? editorState.draftStartHolds.length - 1
          : null;
      } else if (mode === "line") {
        ensureLineStartsFromHolds();
      }
      renderEditor();
    });
  });

  app.querySelector("#toggleLineSpan")?.addEventListener("click", () => {
    toggleLineSpan();
  });

  app.querySelector("#spanAddPhoto")?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    addSpanPhoto();
  });

  app.querySelector("#reverseLineDirection")?.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!window.confirm("Reverse this line so it starts on the other photo? Start holds and off-limits marks will be cleared so you can place them on the new start.")) return;
    reverseLineDirection();
  });

  app.querySelectorAll("[data-span-remove]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      removeSpanPhoto(button.dataset.spanRemove);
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
    else undoActiveLinePoint();
    commitDraftToSelectedProblem();
    renderEditor();
  });

  app.querySelectorAll("[data-new-bound]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (!startNewRestrictedSection()) return;
      editorState.draftMode = "restricted-line";
      editorState.editing = true;
      renderEditor();
    });
  });

  app.querySelectorAll("[data-select-bound]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const index = Number.parseInt(button.dataset.selectBound ?? "", 10);
      if (!selectRestrictedLine(index)) return;
      editorState.draftMode = "restricted-line";
      editorState.editing = true;
      renderEditor();
    });
  });

  app.querySelector("#finishEditing")?.addEventListener("click", () => {
    editorState.editing = false;
    editorState.startInspectorOpen = false;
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
      editorState.activeRestrictedLine = 0;
    } else {
      clearActiveLine();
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
    editorState.editing = true;
    editorState.startInspectorOpen = true;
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
      const problem = selectedProblem();
      adoptSpanForProblem(problem);
      syncPhotoForProblem(problem, { stayIfVisible: true });
      resetDraft();
      renderEditor();
    });
  });

  app.querySelector(".topo-start-radius-handle")?.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    event.stopPropagation();
    const stage = event.currentTarget.closest(".topo-span-photo") || app.querySelector("#topoStage");
    if (!stage) return;

    editorState.selectedStartHoldIndex = Number.parseInt(event.currentTarget.dataset.startIndex ?? "", 10);
    const selected = selectedDraftStartHold();
    const center = selected ? normalizeStartHold(selected.hold) : null;
    if (!center) return;

    const onPointerMove = (moveEvent) => {
      const point = pointFromStageEvent(moveEvent, stage);
      if (!point) return;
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
    editorState.selectedProblemId = editorState.photo
      ? editorState.boulder.problems.find((item) => item.photoId === editorState.photo.id)?.id ?? null
      : null;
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
      selectEditorBoulder(selectButton.dataset.selectUpdated, selectButton.dataset.areaId);
      return;
    }

    const copyOne = event.target.closest("[data-copy-boulder]");
    if (copyOne) {
      event.preventDefault();
      void copyBoulderJson(copyOne.dataset.copyBoulder, copyOne, copyOne.dataset.areaId);
      return;
    }

    const copyAll = event.target.closest("#copyLineJson");
    if (copyAll) {
      event.preventDefault();
      void copyExportJson(copyAll);
      return;
    }

    if (event.target.closest("#downloadContribution")) {
      event.preventDefault();
      downloadExportJson();
    }
  });

  app.querySelector("#topoStage")?.addEventListener("click", (event) => {
    if (Date.now() < ignorePhotoClickUntil) return;
    if (event.target.closest?.(".editor-canvas-tools, .topo-span-bar, .topo-span-remove, .topo-start-radius-handle, .editor-vertex, .topo-marker.start[data-point-kind], .topo-marker.restricted, .topo-bound-index, [data-seed-start]")) return;
    if (!editorState.drawing && event.target.closest?.(".topo-number, .topo-marker.start")) return;

    const pane = event.target.closest?.(".topo-span-photo");
    if (editorState.lineSpan && !pane) return;
    const clickedPhotoId = pane?.dataset.photoId || editorState.photo?.id || "";
    const startPhotoId = lineStartPhotoId();
    const markTool = editorState.drawing && ["start", "restricted", "restricted-line"].includes(editorState.draftMode);
    if (markTool && startPhotoId && clickedPhotoId && clickedPhotoId !== startPhotoId) return;
    if (editorState.drawing && editorState.draftMode === "line" && startPhotoId && clickedPhotoId && clickedPhotoId !== startPhotoId) {
      const startSegment = editorState.draftSegments.find((segment) => segment.photoId === startPhotoId);
      if (!startSegment?.line.length) return;
    }
    if (pane?.dataset.photoId) focusSpanPhoto(pane.dataset.photoId);
    const point = pointFromStageEvent(event, pane || event.currentTarget);
    if (!point) return;

    if (!editorState.drawing) {
      selectEditorProblemFromPhoto(event, point);
      return;
    }

    if (markTool && !lineStartPhotoId()) {
      attachDraftLine();
      claimStartPhoto(editorState.photo?.id);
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
      editorState.startInspectorOpen = true;
      const lineBeforeSeed = editorState.draftPoints.length;
      ensureLineStartsFromHolds();
      if (lineBeforeSeed === 0 && editorState.draftPoints.length > 0) adoptClimbPhoto(editorState.photo?.id);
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

  bindAreaEditor();
}

let editorChromeBound = false;

function bindEditorChrome() {
  if (editorChromeBound) return;
  editorChromeBound = true;
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (editorState.guideOpen) {
      editorState.guideOpen = false;
      renderEditor();
      return;
    }
    if (editorState.exportOpen) {
      editorState.exportOpen = false;
      renderEditor();
      return;
    }
    if (!editorState.placeQuery) return;
    editorState.placeQuery = "";
    const input = app.querySelector("#placeSearch");
    if (input) input.value = "";
    renderPlaceResults();
  });
  document.addEventListener("click", (event) => {
    if (event.target.closest?.(".editor-place-search")) return;
    const panel = app.querySelector("#placeResults");
    if (panel && !panel.hidden) panel.hidden = true;
  });
}

async function initEditor() {
  bindEditorChrome();
  const params = new URLSearchParams(window.location.search);
  try {
    const response = await fetch("data/areas.json");
    if (!response.ok) throw new Error("Could not load areas");
    const areas = await response.json();
    editorState.areas = [...areas].sort((left, right) => (
      String(left.nameEn || left.nameJa || left.id).localeCompare(String(right.nameEn || right.nameJa || right.id))
    ));
    for (const area of editorState.areas) {
      ensureGuideLetters(area.boulders ?? []);
      for (const boulder of area.boulders ?? []) registerBoulder(area, boulder);
    }
    const area = editorState.areas.find((item) => item.id === (params.get("area") ?? "mitake")) ?? editorState.areas[0] ?? null;
    editorState.area = area;
    const preferredBoulderId = params.get("boulder") ?? (params.get("area") ? null : "ninja-iwa");
    const boulder = (preferredBoulderId && editableBoulders(area).find((item) => item.id === preferredBoulderId))
      ?? editableBoulders(area)[0]
      ?? null;
    editorState.boulder = boulder;
    editorState.photo = boulder?.photos?.find((item) => item.id === params.get("photo")) ?? boulder?.photos?.[0] ?? null;
    if (params.get("mode") === "area") editorState.workspace = "area";
    syncEditorUrl();
    renderEditor();
  } catch {
    app.innerHTML = `<section class="editor-card editor-load-error"><h2>Could not load areas</h2><p class="summary">Run the site so data/areas.json is available, then reload.</p></section>`;
  }
}

void initEditor();
