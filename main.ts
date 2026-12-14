// Ironline v5 entry packager — Node standard library only.
//
// Copies the static game (game/) and the staged screenshots (screenshots/)
// into the output directory named by MAKEFUN_OUTPUT_DIR (the grader uses
// /output), then asks the vendored make.fun library to emit dossier.json
// under the scorer's caps. Everything produced gets mode 0755 (dirs) /
// 0644 (files); the output directory itself is left alone because the
// grader owns it and a non-privileged scorer cannot chmod it.
//
// Local run:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const gameDir = join(here, 'game');
const shotsDir = join(here, 'screenshots');

if (!existsSync(join(gameDir, 'index.html'))) {
  console.error('main.ts: game/index.html not found — nothing to package.');
  process.exit(1);
}

// Scorer caps for this bounty: dossier text budget, at most four
// screenshots of at most 256 KiB, plus the game-tree limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
cpSync(gameDir, join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });

function setModes(dir: string): void {
  chmodSync(dir, 0o755);
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) setModes(p);
    else if (e.isFile()) chmodSync(p, 0o644);
  }
}
setModes(join(outDir, 'game'));
setModes(join(outDir, 'screenshots'));

let dossier: string;
try {
  dossier = buildDossier(outDir, caps);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: dossier refused: ${err.message}`);
    process.exit(1);
  }
  throw err;
}

const dossierPath = join(outDir, 'dossier.json');
writeFileSync(dossierPath, dossier);
chmodSync(dossierPath, 0o644);

// The dossier has a hard 4 MiB ceiling (DOSSIER_MAX_BYTES in the vendored
// library). Report the headroom so an oversized dossier is caught here,
// before submission, not by the scorer.
const DOSSIER_CEILING = 4 * 1024 * 1024;
const dossierBytes = statSync(dossierPath).size;
if (dossierBytes > DOSSIER_CEILING - 120 * 1024) {
  console.error(`main.ts: dossier.json is ${dossierBytes} bytes — inside 120 KiB of the ${DOSSIER_CEILING}-byte ceiling. Shrink screenshots first.`);
  process.exit(1);
}

function countFiles(dir: string): number {
  let n = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) n += countFiles(join(dir, e.name));
    else if (e.isFile()) n += 1;
  }
  return n;
}

console.log(
  `main.ts: dossier.json ${statSync(dossierPath).size} bytes; ` +
  `${countFiles(join(outDir, 'game'))} game files, ${countFiles(join(outDir, 'screenshots'))} screenshots.`,
);
