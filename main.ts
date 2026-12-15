// CERMIN SENJA — hand-in program for the spot-the-difference bounty.
// Copies game/ and screenshots/ from this repository into the output
// directory and writes dossier.json with the kit library, unchanged.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });

// Clear only the known contents; the output directory itself may be a
// mount point the program user cannot delete.
for (const name of ['game', 'screenshots', 'dossier.json']) {
  const target = join(outDir, name);
  if (existsSync(target)) rmSync(target, { recursive: true, force: true });
}

cpSync(join(repoDir, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(repoDir, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

// Verify what was handed in: the page and its scripts are present, the
// screenshots are 3-4 real JPEG/PNG files inside the size caps, and the
// dossier itself stays under its cap. Fail loudly rather than hand in
// a broken entry.
const mustExist = ['game/index.html', 'game/src/game.js', 'game/src/scenes.js',
  'game/src/audio.js', 'dossier.json'];
for (const rel of mustExist) {
  if (!existsSync(join(outDir, rel))) throw new Error(`missing from output: ${rel}`);
}
const shots = readdirSync(join(outDir, 'screenshots')).filter((n) => !n.startsWith('.'));
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`screenshots must hold 3-4 images, found ${shots.length}`);
}
for (const name of shots) {
  const path = join(outDir, 'screenshots', name);
  const size = statSync(path).size;
  if (size > 262144) throw new Error(`screenshot ${name} is ${size} bytes, over the 256 KiB cap`);
  const head = readFileSync(path).subarray(0, 4);
  const isJpeg = head[0] === 0xff && head[1] === 0xd8;
  const isPng = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
  if (!isJpeg && !isPng) throw new Error(`screenshot ${name} is neither JPEG nor PNG`);
}
if (dossier.length > 1572864) {
  throw new Error(`dossier is ${dossier.length} bytes, over the 1.5 MiB cap`);
}
const sha = createHash('sha256').update(dossier).digest('hex');
console.log(`CERMIN SENJA handed in: ${shots.length} screenshots, ` +
  `dossier ${dossier.length} bytes sha256 ${sha} -> ${outDir}`);
