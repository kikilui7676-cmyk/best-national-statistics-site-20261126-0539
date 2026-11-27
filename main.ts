// main.ts — NusaStat entry program (Node 22, standard library only).
//
// Copies app/ and screenshots/ from this repository into the output
// directory and writes /output/dossier.json with buildDossier from
// vendor/makefun-frontend.ts (the kit's copy, unchanged).
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
// The program is deterministic: the same repository always yields
// the same output bytes.

import { buildDossier } from "./vendor/makefun-frontend.ts";
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function copyTree(name: string): void {
  const src = join(repoRoot, name);
  const dst = join(outDir, name);
  if (!existsSync(src)) {
    throw new Error(`missing ${name}/ in repository`);
  }
  cpSync(src, dst, { recursive: true });
}

function countFiles(dir: string): number {
  let n = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    n += entry.isDirectory() ? countFiles(p) : 1;
  }
  return n;
}

// Never remove outDir itself: the grader runs as uid 65534 and /output is
// a mount it cannot rmdir (EPERM -> exit 1). Clear only its known children.
mkdirSync(outDir, { recursive: true });
for (const name of ["app", "screenshots", "dossier.json"]) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
copyTree("app");
copyTree("screenshots");

const appFiles = countFiles(join(outDir, "app"));
const shotFiles = countFiles(join(outDir, "screenshots"));
const indexStat = statSync(join(outDir, "app", "index.html"));
if (!indexStat.isFile() || indexStat.size === 0) {
  throw new Error("app/index.html is missing or empty");
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log(`copied app/ (${appFiles} files) and screenshots/ (${shotFiles} files)`);
console.log(`wrote ${outDir}/dossier.json (${dossier.length} bytes)`);
