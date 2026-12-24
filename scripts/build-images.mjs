// Writes WebP copies of every photograph at the widths the site requests. Runs before each build.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { widths } from "../src/lib/image-widths.mjs";

const src = "public/images", out = "public/_img";
const files = (await readdir(src, { recursive: true })).filter((f) => /\.(jpe?g|png)$/i.test(f));
const time = (f) => stat(f).then((s) => s.mtimeMs, () => 0);
let made = 0;
for (const f of files) {
  const from = path.join(src, f);
  for (const w of widths) {
    const to = path.join(out, `${f.replace(/\.\w+$/, "")}-${w}.webp`);
    if ((await time(to)) > (await time(from))) continue;
    await mkdir(path.dirname(to), { recursive: true });
    await sharp(from).resize({ width: w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(to);
    made++;
  }
}
console.log(`images: ${files.length} photographs, ${made} files written`);
