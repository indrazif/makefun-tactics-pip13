// Ronda Kampung: Lawan Maling Motor — hand-in script.
// Stages the playable game and its four judge screenshots into the output
// folder, then builds the dossier the judge reads with the bounty's own
// vendored helper.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  cpSync(join(here, folder), join(out, folder), { recursive: true });
}

// Caps from the bounty spec: text and screenshot caps shape the dossier
// bytes, game caps only refuse — passing them here fails a too-big entry
// on this machine before it ever reaches the gate.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`ronda kampung: game/ + 4 screenshots staged, dossier.json ${dossier.length} bytes -> ${out}`);
