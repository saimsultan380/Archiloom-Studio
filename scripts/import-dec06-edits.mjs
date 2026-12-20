/**
 * Compresses images from public/06-DEC-2026-EDITS/06-DEC-2026-EDITS
 * into public/images/*.webp.
 *
 * Usage: node scripts/import-dec06-edits.mjs
 */
import { existsSync, mkdirSync, statSync, writeFileSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const srcRoot = join(root, "public/06-DEC-2026-EDITS/06-DEC-2026-EDITS");
const outDir = join(root, "public/images");

async function convert(srcRel, destName, maxWidth = 1920, quality = 78) {
  const src = join(srcRoot, srcRel);
  if (!existsSync(src)) {
    console.warn(`[missing] ${srcRel}`);
    return;
  }
  const before = statSync(src).size;
  const img = sharp(src, { limitInputPixels: false, failOn: "none" }).rotate();
  const meta = await img.metadata();
  const pipeline =
    meta.width && meta.width > maxWidth
      ? img.resize({ width: maxWidth, withoutEnlargement: true })
      : img;
  const buffer = await pipeline.webp({ quality, effort: 4 }).toBuffer();
  writeFileSync(join(outDir, destName), buffer);
  console.log(
    `${destName}: ${(before / 1024 / 1024).toFixed(2)} MB -> ${(buffer.length / 1024).toFixed(0)} KB`,
  );
}

async function run() {
  mkdirSync(outDir, { recursive: true });

  // 13 Hero Background Slider Images
  for (let i = 1; i <= 13; i++) {
    const num = String(i).padStart(2, "0");
    await convert(`BACKGROUND SLIDER IMAGES/SLID-IMAGE-${num}.png`, `hero-slide-${num}.webp`, 1920, 76);
  }

  // About Us & Services Banners
  await convert("ABOUT US PAGE/ABOUT US PAGE BANNER.png", "about-banner.webp", 1920, 80);
  await convert("SERVICES PAGE/SERVICES PAGE BANNER.png", "services-banner.webp", 1920, 80);

  // Crop left studio portion of ABOUT US PAGE BANNER for Home About section
  const aboutBannerSrc = join(srcRoot, "ABOUT US PAGE/ABOUT US PAGE BANNER.png");
  if (existsSync(aboutBannerSrc)) {
    const meta = await sharp(aboutBannerSrc, { limitInputPixels: false }).metadata();
    if (meta.width && meta.height) {
      const cropWidth = Math.round(meta.width * 0.54);
      const buf = await sharp(aboutBannerSrc, { limitInputPixels: false })
        .extract({ left: 0, top: 0, width: cropWidth, height: meta.height })
        .resize({ width: 1200, withoutEnlargement: true })
        .webp({ quality: 80, effort: 4 })
        .toBuffer();
      writeFileSync(join(outDir, "about-studio.webp"), buf);
      console.log(`about-studio.webp: cropped -> ${(buf.length / 1024).toFixed(0)} KB`);
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
