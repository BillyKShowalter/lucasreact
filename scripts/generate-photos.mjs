import fs from "fs";
import path from "path";

async function run() {
  let sharp;

  try {
    const loaded = await import("sharp");
    sharp = loaded.default ?? loaded;
  } catch {
    console.error("sharp is required. Run: npm install --save-dev sharp");
    process.exit(1);
  }

  const publicDir = path.join(
    path.dirname(new URL(import.meta.url).pathname),
    "..",
    "public",
    "images",
  );
  const files = fs.readdirSync(publicDir);
  const widths = [320, 640, 1024];

  // accept png, jpg, jpeg, webp
  const images = files.filter(
    (f) =>
      f.endsWith(".png") ||
      f.endsWith(".jpg") ||
      f.endsWith(".jpeg") ||
      f.endsWith(".webp"),
  );

  const manifest = {};

  for (const file of images) {
    // skip logos and already-generated variants
    if (/^logo/.test(file)) continue;
    if (/-320\.|-640\.|-1024\./.test(file)) continue;
    if (/\.ai$/.test(file)) continue;

    const ext = path.extname(file).toLowerCase();
    const basename = path.basename(file, ext);
    const srcPath = path.join(publicDir, file);

    // read buffer once
    let buffer;
    try {
      buffer = fs.readFileSync(srcPath);
    } catch {
      console.warn("Could not read", srcPath);
      continue;
    }

    const webpParts = [];
    const fallbackParts = [];

    for (const w of widths) {
      const outFallback = path.join(publicDir, `${basename}-${w}${ext}`);
      const outWebp = path.join(publicDir, `${basename}-${w}.webp`);
      try {
        if (ext === ".png") {
          await sharp(buffer)
            .resize({ width: w })
            .png({ quality: 90 })
            .toFile(outFallback);
        } else if (ext === ".jpg" || ext === ".jpeg") {
          await sharp(buffer)
            .resize({ width: w })
            .jpeg({ quality: 90 })
            .toFile(outFallback);
        } else if (ext === ".webp") {
          await sharp(buffer)
            .resize({ width: w })
            .webp({ quality: 80 })
            .toFile(outFallback);
        }

        await sharp(buffer)
          .resize({ width: w })
          .webp({ quality: 80 })
          .toFile(outWebp);

        const webpPath = `/images/${basename}-${w}.webp`;
        const fallbackPath = `/images/${basename}-${w}${ext}`;
        webpParts.push(`${webpPath} ${w}w`);
        fallbackParts.push(`${fallbackPath} ${w}w`);

        console.log("Generated", outFallback, outWebp);
      } catch (err) {
        console.error("Failed to process", file, err.message || err);
      }
    }

    manifest[file] = {
      webp: webpParts.join(", "),
      fallback: fallbackParts.join(", "),
    };
  }

  try {
    const outManifest = path.join(publicDir, "srcsets.json");
    fs.writeFileSync(outManifest, JSON.stringify(manifest, null, 2), "utf8");
    console.log("Wrote srcsets manifest to", outManifest);
  } catch (err) {
    console.error("Failed to write srcsets manifest", err.message || err);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
