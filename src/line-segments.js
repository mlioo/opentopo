function normalizeTopoLine(points) {
  if (!Array.isArray(points)) return [];
  return points.filter((point) => (
    Array.isArray(point)
    && point.length >= 2
    && Number.isFinite(Number(point[0]))
    && Number.isFinite(Number(point[1]))
  )).map((point) => [Number(point[0]), Number(point[1])]);
}

function problemLineSegments(problem) {
  const stored = Array.isArray(problem?.segments) ? problem.segments : [];
  const segments = [];
  for (const segment of stored) {
    const photoId = String(segment?.photoId ?? "").trim();
    const line = normalizeTopoLine(segment?.line);
    if (!photoId || line.length === 0 || segments.some((item) => item.photoId === photoId)) continue;
    segments.push({ photoId, line });
  }
  if (segments.length > 0) return segments;

  const photoId = String(problem?.photoId ?? "").trim();
  const line = normalizeTopoLine(problem?.line);
  if (photoId && line.length > 0) return [{ photoId, line }];
  return [];
}

function problemLineOnPhoto(problem, photoId) {
  if (!photoId) return [];
  return problemLineSegments(problem).find((segment) => segment.photoId === photoId)?.line ?? [];
}

function problemUsesPhoto(problem, photoId) {
  if (!problem || !photoId) return false;
  if (problemLineSegments(problem).some((segment) => segment.photoId === photoId)) return true;
  return problem.photoId === photoId;
}

function problemLineRole(problem, photoId) {
  const segments = problemLineSegments(problem);
  const index = segments.findIndex((segment) => segment.photoId === photoId);
  if (index < 0) {
    return {
      line: [],
      index: -1,
      count: segments.length,
      isStart: false,
      isEnd: false,
      continuesBefore: false,
      continuesAfter: false,
      prevPhotoId: null,
      nextPhotoId: null
    };
  }

  return {
    line: segments[index].line,
    index,
    count: segments.length,
    isStart: index === 0,
    isEnd: index === segments.length - 1,
    continuesBefore: index > 0,
    continuesAfter: index < segments.length - 1,
    prevPhotoId: segments[index - 1]?.photoId ?? null,
    nextPhotoId: segments[index + 1]?.photoId ?? null
  };
}

function lineContinuationMarkup(line, role) {
  if (!role || line.length < 2) return "";
  const parts = [];
  if (role.continuesBefore) parts.push(lineDirectionArrow(line[0], line[1], "start"));
  if (role.continuesAfter) parts.push(lineDirectionArrow(line[line.length - 2], line[line.length - 1], "end"));
  if (!parts.length) return "";
  return `<g class="topo-line-join" aria-hidden="true">${parts.join("")}</g>`;
}

function lineDirectionArrow(from, to, place = "end") {
  const dx = Number(to[0]) - Number(from[0]);
  const dy = Number(to[1]) - Number(from[1]);
  const length = Math.hypot(dx, dy) || 1;
  const ux = dx / length;
  const uy = dy / length;
  const head = 2.4;
  const wing = 1.45;
  const travel = Math.min(head, length);
  const tip = place === "start"
    ? [Number(from[0]) + ux * travel, Number(from[1]) + uy * travel]
    : [Number(to[0]), Number(to[1])];
  const left = [tip[0] - ux * head + (-uy) * wing, tip[1] - uy * head + ux * wing];
  const right = [tip[0] - ux * head - (-uy) * wing, tip[1] - uy * head - ux * wing];
  const format = (point) => `${point[0].toFixed(2)},${point[1].toFixed(2)}`;
  return `<polyline points="${format(left)} ${format(tip)} ${format(right)}"></polyline>`;
}
