// Ironline entry packager (Node standard library only).
//
// The deliverable is the static game in game/ plus the screenshots in
// screenshots/. This program copies both trees into the output directory
// (MAKEFUN_OUTPUT_DIR, or /output in the grader), asks the vendored make.fun
// library to build dossier.json under the scorer's caps, and normalises the
// permissions of everything it produced: directories 0755, files 0644. The
// output directory itself is never chmodded, because the grader owns it and
// a non-privileged scorer cannot change its mode.
//
// Run locally with:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const gameSource = join(repoRoot, 'game');
const shotsSource = join(repoRoot, 'screenshots');
const indexPage = join(gameSource, 'index.html');

if (!existsSync(indexPage)) {
  console.error('main.ts: game/index.html is missing; there is no entry page to hand in.');
  process.exit(1);
}

// The scorer's caps: dossier text budget, at most four screenshots of at most
// 256 KiB each, and the game tree limits (file count, total bytes, path size).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outputDir, { recursive: true });
cpSync(gameSource, join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(shotsSource)) {
  cpSync(shotsSource, join(outputDir, 'screenshots'), { recursive: true });
}

/** Set mode 0755 on a directory this program created and 0644 on the files under it. */
function normaliseModes(dir: string): void {
  chmodSync(dir, 0o755);
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      normaliseModes(path);
    } else if (entry.isFile()) {
      chmodSync(path, 0o644);
    }
  }
}

normaliseModes(join(outputDir, 'game'));
normaliseModes(join(outputDir, 'screenshots'));

let dossier: string;
try {
  dossier = buildDossier(outputDir, caps);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exit(1);
  }
  throw err;
}

const dossierPath = join(outputDir, 'dossier.json');
writeFileSync(dossierPath, dossier);
chmodSync(dossierPath, 0o644);

/** Count plain files under a directory, recursively. */
function countFiles(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) total += countFiles(join(dir, entry.name));
    else if (entry.isFile()) total += 1;
  }
  return total;
}

const dossierBytes = statSync(dossierPath).size;
const gameFiles = countFiles(join(outputDir, 'game'));
const shotFiles = countFiles(join(outputDir, 'screenshots'));
console.log(`main.ts: wrote ${dossierPath} (${dossierBytes} bytes) from ${gameFiles} game files and ${shotFiles} screenshots.`);
