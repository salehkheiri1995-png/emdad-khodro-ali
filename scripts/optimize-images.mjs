import { readdirSync } from "node:fs";
import sharp from "sharp";

const srcDir = "public/images";
const names = readdirSync(srcDir).filter((n) => n.endsWith(".png"));

for (const name of names) {
  const src = `${srcDir}/${name}`;
  const base = name.replace(/\.png$/, "");
  const image = sharp(src);

  const meta = await image.metadata();

  // Decide max width per image type
  let width = 1200;
  if (base.startsWith("hero")) width = 1280;
  else if (base.startsWith("logo")) width = 512;
  else width = 900;
  if (meta.width <= width) width = meta.width;

  const out = `${srcDir}/${base}.webp`;
  await image.resize({ width }).webp({ quality: 82 }).toFile(out);
  const outMeta = await sharp(out).metadata();
  console.log(`${base}.webp  ${outMeta.width}x${outMeta.height}  ${outMeta.size} bytes`);
}
console.log("done");
