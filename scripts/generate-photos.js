/*
Batch-generate responsive PNG and WEBP variants for site photos in public/images.
Usage: node scripts/generate-photos.js
Requires: sharp installed as a dev dependency (already used by other scripts).

Behavior:
- Scans public/images for .png files.
- Skips files that look like logos (logo*.png), and files already suffixed with -320/-640/-1024.
- For each source PNG, generates {name}-320.png/.webp, {name}-640.png/.webp, {name}-1024.png/.webp.
- Leaves original files untouched.
*/

const fs = require('fs');
const path = require('path');

async function run() {
  let sharp;
  try {
    sharp = require('sharp');
  } catch (e) {
    console.error('sharp is required. Run: npm install --save-dev sharp');
    process.exit(1);
  }

  const publicDir = path.join(__dirname, '..', 'public', 'images');
  const files = fs.readdirSync(publicDir);
  const widths = [320, 640, 1024];

  // accept png, jpg, jpeg
  const images = files.filter((f) => f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.jpeg'));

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
    } catch (e) {
      console.warn('Could not read', srcPath, e.message || e);
      continue;
    }

    // build maps used to generate srcset strings
    const webpParts = [];
    const fallbackParts = [];

    for (const w of widths) {
      const outFallback = path.join(publicDir, `${basename}-${w}${ext}`);
      const outWebp = path.join(publicDir, `${basename}-${w}.webp`);
      try {
        // generate fallback in same format as original (png or jpeg)
        if (ext === '.png') {
          await sharp(buffer).resize({ width: w }).png({ quality: 90 }).toFile(outFallback);
        } else {
          await sharp(buffer).resize({ width: w }).jpeg({ quality: 90 }).toFile(outFallback);
        }

        await sharp(buffer).resize({ width: w }).webp({ quality: 85 }).toFile(outWebp);

        // webpaths for manifest (served from /images/... in public)
        const webpPath = `/images/${basename}-${w}.webp`;
        const fallbackPath = `/images/${basename}-${w}${ext}`;
        webpParts.push(`${webpPath} ${w}w`);
        fallbackParts.push(`${fallbackPath} ${w}w`);

        console.log('Generated', outFallback, outWebp);
      } catch (err) {
        console.error('Failed to process', file, err.message || err);
      }
    }

    manifest[file] = {
      webp: webpParts.join(', '),
      fallback: fallbackParts.join(', ')
    };
  }

  // write manifest
  try {
    const outManifest = path.join(publicDir, 'srcsets.json');
    fs.writeFileSync(outManifest, JSON.stringify(manifest, null, 2), 'utf8');
    console.log('Wrote srcsets manifest to', outManifest);
  } catch (err) {
    console.error('Failed to write srcsets manifest', err.message || err);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
