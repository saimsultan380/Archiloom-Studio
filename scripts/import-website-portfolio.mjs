/**
 * Re-imports ALL active project packs from public/WEBSITE PORTFOLIO
 * into public/images/{slug}-NN.webp (and {slug}-completion.webp for GIFs).
 * Removes stale {slug}-NN.webp frames before writing so counts match exactly.
 *
 * Usage: node scripts/import-website-portfolio.mjs
 */
import { existsSync, mkdirSync, readdirSync, statSync, unlinkSync, writeFileSync } from "fs";
import { extname, join } from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const srcRoot = join(root, "public/WEBSITE PORTFOLIO");
const outDir = join(root, "public/images");
const MAX_WIDTH = 1920;
const WEBP_QUALITY = 78;

const jobs = [
  {
    slug: "brooks-building",
    dirs: ["ARCHITECTURE & RENDERING PROJECTS/BROOKS BUILDING EXTERIOR - CANADA- (ft-mm)"],
    gifs: true,
  },
  {
    slug: "business-complex",
    dirs: ["ARCHITECTURE & RENDERING PROJECTS/BUSSINESS COMPLEX"],
  },
  {
    slug: "flavoursrest",
    dirs: ["ARCHITECTURE & RENDERING PROJECTS/FLAVOURSREST RESTAURANT EXTERIOR - CANADA- (ft-mm)"],
    gifs: true,
  },
  {
    slug: "galleria-center",
    dirs: ["ARCHITECTURE & RENDERING PROJECTS/GALLERIA CENTER"],
  },
  {
    slug: "lomond-community-center",
    dirs: [
      "ARCHITECTURE & RENDERING PROJECTS/LOMOND COMMUNITY CENTER - CANADA- (ft-mm)",
      "COMMERCIAL AND INTERIOR DESIGN PROJECTS/LOMOND COMMUNITY CENTER - CANADA- (ft-mm)",
    ],
  },
  {
    slug: "modern-usa-house",
    dirs: ["ARCHITECTURE & RENDERING PROJECTS/MODERN USA HOUSE"],
    gifs: true,
  },
  {
    slug: "naache",
    dirs: ["ARCHITECTURE & RENDERING PROJECTS/NAACHE COMMONS  SITE  - CANADA - (ft-mm)"],
  },
  {
    slug: "residential-building",
    dirs: ["ARCHITECTURE & RENDERING PROJECTS/RESIDENTIAL BUILDLING"],
  },
  {
    slug: "richards-residence",
    dirs: ["ARCHITECTURE & RENDERING PROJECTS/RICHARDS RESIDENCE -OKLAND,CA - USA"],
    gifs: true,
  },
  {
    slug: "usa-ranch-house",
    dirs: ["ARCHITECTURE & RENDERING PROJECTS/USA-RANCH HOUSE"],
    gifs: true,
  },
  {
    slug: "seven-leaves",
    dirs: ["COMMERCIAL AND INTERIOR DESIGN PROJECTS/7-LEAVES CAFE-SAN FRANCISCO, CA - USA- (mm)"],
  },
  {
    slug: "barrett-jackson",
    dirs: ["COMMERCIAL AND INTERIOR DESIGN PROJECTS/BARRETT JACKSON STORE - USA- (ft)"],
  },
  {
    slug: "bin-yaber-02",
    dirs: ["COMMERCIAL AND INTERIOR DESIGN PROJECTS/BIN YABER DRIVING -02 - UAE - (mm)"],
  },
  {
    slug: "chaos-karts",
    dirs: ["COMMERCIAL AND INTERIOR DESIGN PROJECTS/CHAOSKARTS - DUBAI - UAE"],
    gifs: true,
  },
  {
    slug: "cinnabon",
    dirs: ["COMMERCIAL AND INTERIOR DESIGN PROJECTS/CHINNABON - LAH- PK - (ft)"],
  },
  {
    slug: "dedicated-healthy-meal",
    dirs: ["COMMERCIAL AND INTERIOR DESIGN PROJECTS/DEDICATED HEALTHY MEAL - CANADA- (ft-mm)"],
  },
  {
    slug: "e-outdoors",
    dirs: ["COMMERCIAL AND INTERIOR DESIGN PROJECTS/E - OUTDOOR STORE - CANADA- (ft)"],
    gifs: true,
    preferGif: "DRAWINGS.gif",
  },
  {
    slug: "finish-line",
    dirs: ["COMMERCIAL AND INTERIOR DESIGN PROJECTS/FINISH LINE HAIRCUT - USA- (ft)"],
    gifs: true,
  },
  {
    slug: "lamborghini",
    dirs: ["COMMERCIAL AND INTERIOR DESIGN PROJECTS/LAMBORGINI SHOP -TOKYO - JAPAN- (mm)"],
    gifs: true,
  },
  {
    slug: "masala",
    dirs: ["COMMERCIAL AND INTERIOR DESIGN PROJECTS/MASALA PIZZA -5 - SCHAUMBURG, IL, USA - (ft)"],
    gifs: true,
    preferGif: "DRAWINGS.gif",
  },
  {
    slug: "motion-sportswear",
    dirs: ["COMMERCIAL AND INTERIOR DESIGN PROJECTS/MOTION SPORTS WEAR STORE - KSA- (mm)"],
  },
];

function rankFile(name) {
  const lower = name.toLowerCase();
  if (lower.includes("thumbnail image for portfolio")) return 0;
  if (lower.includes("thumbnail image for project") || lower.includes("thumbnail image project")) return 1;
  return 2;
}

function clearOldFrames(slug) {
  const re = new RegExp(`^${slug}-(\\d{2}|completion)\\.webp$`);
  for (const name of readdirSync(outDir)) {
    if (re.test(name)) {
      unlinkSync(join(outDir, name));
    }
  }
}

async function writeWebp(src, dest) {
  const img = sharp(src, { limitInputPixels: false, animated: false, failOn: "none" }).rotate();
  const meta = await img.metadata();
  let pipeline = img;
  if (meta.width && meta.width > MAX_WIDTH) {
    pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  }
  const buffer = await pipeline.webp({ quality: WEBP_QUALITY, effort: 4 }).toBuffer();
  writeFileSync(dest, buffer);
  return buffer.length;
}

async function writeAnimatedWebp(src, dest) {
  const buffer = await sharp(src, { animated: true, pages: -1, limitInputPixels: false, failOn: "none" })
    .webp({ quality: 72, effort: 4 })
    .toBuffer();
  writeFileSync(dest, buffer);
  return buffer.length;
}

async function run() {
  mkdirSync(outDir, { recursive: true });
  let totalBefore = 0;
  let totalAfter = 0;

  for (const job of jobs) {
    clearOldFrames(job.slug);
    const stills = [];
    const gifs = [];

    for (const relDir of job.dirs) {
      const absDir = join(srcRoot, relDir);
      if (!existsSync(absDir)) {
        console.warn(`[missing] ${relDir}`);
        continue;
      }
      const names = readdirSync(absDir).sort((a, b) => a.localeCompare(b));
      for (const name of names) {
        const full = join(absDir, name);
        if (!statSync(full).isFile()) continue;
        const ext = extname(name).toLowerCase();
        const size = statSync(full).size;
        if ([".png", ".jpg", ".jpeg", ".webp"].includes(ext)) {
          stills.push({ name, full, size });
        } else if (ext === ".gif") {
          gifs.push({ name, full, size });
        }
      }
    }

    stills.sort((a, b) => rankFile(a.name) - rankFile(b.name) || a.name.localeCompare(b.name));

    let index = 1;
    for (const file of stills) {
      const num = String(index).padStart(2, "0");
      const dest = join(outDir, `${job.slug}-${num}.webp`);
      const after = await writeWebp(file.full, dest);
      totalBefore += file.size;
      totalAfter += after;
      index += 1;
    }

    let hasGif = false;
    if (job.gifs && gifs.length > 0) {
      const chosenGif =
        (job.preferGif && gifs.find((g) => g.name.toLowerCase() === job.preferGif.toLowerCase())) || gifs[0];
      const dest = join(outDir, `${job.slug}-completion.webp`);
      const after = await writeAnimatedWebp(chosenGif.full, dest);
      totalBefore += chosenGif.size;
      totalAfter += after;
      hasGif = true;
    }

    console.log(
      `${job.slug}: ${stills.length} stills${hasGif ? " + drawings/completion loop" : ""}`,
    );
  }

  console.log(
    `compressed ${(totalBefore / 1024 / 1024).toFixed(2)} MB -> ${(totalAfter / 1024 / 1024).toFixed(2)} MB`,
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
