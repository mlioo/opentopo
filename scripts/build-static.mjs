import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distRoot = path.join(repoRoot, "dist");

await rm(distRoot, { recursive: true, force: true });
await mkdir(distRoot, { recursive: true });

await cp(path.join(repoRoot, "index.html"), path.join(distRoot, "index.html"));
await cp(path.join(repoRoot, "editor.html"), path.join(distRoot, "editor.html"));
await cp(path.join(repoRoot, "etiquette.html"), path.join(distRoot, "etiquette.html"));
await cp(path.join(repoRoot, "src"), path.join(distRoot, "src"), { recursive: true });
await cp(path.join(repoRoot, "public"), distRoot, { recursive: true });

console.log("Built static site into dist");
