// Vietnam in Numbers — hand-in program (Node 22, standard library only).
//
// The site is plain static files in app/ and its screenshots in screenshots/.
// This program hands them in: it copies both folders into the grader's
// output directory and writes dossier.json there, the summary the judge reads
// (screenshots, first-load bytes, and the site's source), using the make.fun
// dossier library vendored at vendor/makefun-frontend.ts. That library file
// is the kit's copy, unchanged; the scorer rebuilds the dossier with its own
// copy and requires the two to match byte for byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The program runs twice and both runs must write the same bytes, so it
// copies files as they are and never stamps a time or random value.

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The repository root: the folder this file lives in.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));

// The grader gives a writable /output; local runs use MAKEFUN_OUTPUT_DIR.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, as the kit states them: the dossier is refused
// above these, so the program hands them to buildDossier unchanged.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function fail(message) {
  throw new Error(`vietnam-in-numbers: ${message}`);
}

function copyFolder(name) {
  const source = join(repoRoot, name);
  if (!existsSync(source) || !statSync(source).isDirectory()) {
    fail(`missing folder ${name}/ beside main.ts`);
  }
  cpSync(source, join(outputDir, name), { recursive: true });
}

function handIn() {
  const index = join(repoRoot, 'app', 'index.html');
  if (!existsSync(index) || !statSync(index).isFile()) {
    fail('app/index.html is missing — the site has nothing to hand in');
  }
  mkdirSync(outputDir, { recursive: true });
  copyFolder('app');
  copyFolder('screenshots');
  const dossierPath = join(outputDir, 'dossier.json');
  writeFileSync(dossierPath, buildDossier(outputDir, DOSSIER_LIMITS));
  if (statSync(dossierPath).size === 0) {
    fail('dossier.json was written empty — the hand-in is incomplete');
  }
}

handIn();
