// On Windows, Next's static export writes prefetch files as `__next.about/__PAGE__.txt`,
// but the browser asks for `__next.about.__PAGE__.txt`. Rename them to match.
import { readdirSync, renameSync, rmSync } from "node:fs";
import path from "node:path";

for (const entry of readdirSync("out", { recursive: true, withFileTypes: true })) {
  if (!entry.isDirectory() || !entry.name.startsWith("__next.")) continue;
  const dir = path.join(entry.parentPath, entry.name);
  for (const file of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!file.isFile()) continue;
    const from = path.join(file.parentPath, file.name);
    renameSync(from, `${dir}.${path.relative(dir, from).split(path.sep).join(".")}`);
  }
  rmSync(dir, { recursive: true });
}
