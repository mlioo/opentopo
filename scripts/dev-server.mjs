import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = repoRoot;
const publicRoot = path.join(repoRoot, "public");
const port = Number.parseInt(process.env.PORT ?? "4173", 10);
const host = process.env.HOST ?? "127.0.0.1";

const contentTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".xml", "application/xml; charset=utf-8"],
  [".txt", "text/plain; charset=utf-8"],
  [".svg", "image/svg+xml; charset=utf-8"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"]
]);

function resolveRequestPath(requestUrl) {
  const url = new URL(requestUrl, `http://${host}:${port}`);
  const normalized = path.normalize(decodeURIComponent(url.pathname));
  const relativePath = normalized === "/" ? "index.html" : normalized.replace(/^[/\\]+/, "");
  const filePath = path.join(root, relativePath);

  if (!filePath.startsWith(root)) {
    return null;
  }

  return { filePath, relativePath };
}

const server = createServer(async (request, response) => {
  try {
    const resolved = resolveRequestPath(request.url ?? "/");

    if (!resolved) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }

    let filePath = resolved.filePath;
    let fileStat;

    try {
      fileStat = await stat(filePath);
    } catch {
      filePath = path.join(publicRoot, resolved.relativePath);
      if (!filePath.startsWith(publicRoot)) {
        response.writeHead(403);
        response.end("Forbidden");
        return;
      }
      fileStat = await stat(filePath);
    }

    if (fileStat.isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }

    const body = await readFile(filePath);
    const ext = path.extname(filePath);
    response.writeHead(200, {
      "content-type": contentTypes.get(ext) ?? "application/octet-stream",
      "cache-control": "no-store"
    });
    response.end(body);
  } catch {
    response.writeHead(404);
    response.end("Not found");
  }
});

server.listen(port, host, () => {
  console.log(`OpenTopo running at http://${host}:${port}`);
});
