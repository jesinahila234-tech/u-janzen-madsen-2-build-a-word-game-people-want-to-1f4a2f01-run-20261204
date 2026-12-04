// Wordmeld — make.fun entry point.
//
// What this script does, in order:
//   1. Mirror game/ and screenshots/ (which sit beside this file) into the
//      output folder, replacing any stale copies already there.
//   2. Ask the vendor dossier builder to describe that folder as JSON.
//   3. Save the result as dossier.json inside the output folder.
//
// The output folder comes from MAKEFUN_OUTPUT_DIR, or /output when unset.

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from './vendor/makefun-game.ts';

// The entry's own folders live next to this script; the dossier goes here.
const here = import.meta.dirname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// How much of the entry the dossier may carry (the bounty's gate caps).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Replace one staged folder with a fresh copy of its source.
function stage(name: string): void {
  const target = join(outDir, name);
  rmSync(target, { recursive: true, force: true });
  cpSync(join(here, name), target, { recursive: true });
}

try {
  mkdirSync(outDir, { recursive: true });
  stage('game');
  stage('screenshots');
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(err.message);
    process.exit(1);
  }
  throw err;
}
