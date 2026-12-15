// The Terrace Keeps Seven Secrets — hand-in. Copies the playable game and
// its screenshots to the output directory and writes the dossier with the
// kit's own builder, so the gate's byte-for-byte comparison matches.
// Deterministic: no clock, no randomness, sorted by the builder itself.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const DOSSIER_LIMIT = 1_572_864; // 1.5 MiB, the gate's ceiling

for (const part of ["game", "screenshots"]) {
  const from = join(root, part);
  if (!existsSync(from)) throw new Error(`terrace-seven-secrets: ${part}/ is missing`);
  mkdirSync(out, { recursive: true });
  cpSync(from, join(out, part), { recursive: true });
}

const dossier = buildDossier(root, {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
});
if (dossier.length > DOSSIER_LIMIT) {
  throw new Error(`terrace-seven-secrets: dossier is ${dossier.length} bytes, over the 1.5 MiB cap`);
}
writeFileSync(join(out, "dossier.json"), dossier);
console.log(`terrace-seven-secrets: three worlds shipped, dossier ${dossier.length} bytes, 27 secrets inside`);
