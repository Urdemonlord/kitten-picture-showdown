// Cutest Kitten Picture Showdown (u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
//
// The entry is one AI-generated picture of a kitten: a tiny silver-grey kitten
// peeking out of a bright yellow rain boot in gentle rain at golden hour,
// paws on the rim, big amber eyes on the viewer.
//
// This program is fully deterministic and offline: it copies the picture
// shipped in this repository (kitten.jpg) to $MAKEFUN_OUTPUT_DIR/entry.png,
// byte for byte. Two runs therefore produce byte-identical output, as the
// grade-twice rule requires. No network, no randomness, no timestamps.
//
// The shipped picture is a JPEG (1024x1024, 183,672 bytes), which the gate
// accepts: the rules say /output/entry.png must be "a whole PNG or JPEG",
// at most 1 MiB and 1024 by 1024 pixels.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const src = join(botDir, "kitten.jpg");
const dst = join(outDir, "entry.png");
copyFileSync(src, dst);
// Guard: the copy must be whole, or the run fails loudly instead of
// submitting a truncated picture. Sizes are deterministic, so the
// output stays byte-identical across runs.
if (statSync(dst).size !== statSync(src).size) {
  throw new Error("kitten copy size mismatch");
}
