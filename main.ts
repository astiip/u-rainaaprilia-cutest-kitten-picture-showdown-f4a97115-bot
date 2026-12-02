// Cutest Kitten Picture Showdown — the entry program.
//
// The picture is already made: a tiny cream kitten wrapped snug in
// a soft pink knitted blanket, one small paw out holding a white
// daisy, big amber eyes looking straight at the viewer, warm cream
// background, no words in the frame. It sits next to this file as
// entry.png (1024 by 1024, about 164 KB). This program only carries
// that exact file into the output folder, byte for byte, so every
// run writes the same picture.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const picture = readFileSync(new URL('./entry.png', import.meta.url));
writeFileSync(join(outDir, 'entry.png'), picture);

// Read the picture back and confirm the copy is whole before finishing.
const written = readFileSync(join(outDir, 'entry.png'));
if (written.length !== picture.length) {
  throw new Error('entry.png copy is incomplete');
}
