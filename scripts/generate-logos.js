/*
Generate PNG and WEBP fallbacks from SVG logo files.
Usage: node scripts/generate-logos.js
This script requires `sharp` to be installed.
It reads public/images/logo.svg and public/images/logo-white.svg and writes
public/images/{logo,logo-white}.{png,webp}

We generate a reasonably large raster (800px width) which is useful for most layouts;
smaller sizes can be derived by the image CDN or added here as needed.
*/
/* eslint-disable @typescript-eslint/no-require-imports */

const fs = require('fs');
const path = require('path');

async function generate() {
  let sharp;
  try {
    sharp = require('sharp');
  } catch {
    console.error('sharp is not installed. Run: npm install --save-dev sharp');
    process.exit(1);
  }

  const publicDir = path.join(__dirname, '..', 'public', 'images');
  const variants = ['logo', 'logo-white'];
  // responsive widths to generate (320, 640, 1024)
  const widths = [320, 640, 1024];

  // Ensure a clean white SVG exists by deriving it from logo.svg (helps avoid editor-specific constructs)
  try {
    const baseSvgPath = path.join(publicDir, 'logo.svg');
    const whiteSvgPath = path.join(publicDir, 'logo-white.svg');
    if (fs.existsSync(baseSvgPath)) {
      let baseText = fs.readFileSync(baseSvgPath, 'utf8');
      baseText = baseText.replace(/<\?xml[^>]*\?>/g, '').replace(/<!DOCTYPE[^>]*>/g, '');
      // replace common dark fills with white
      baseText = baseText.replace(/fill="#000000"/g, 'fill="#ffffff"').replace(/fill="#000"/g, 'fill="#ffffff"').replace(/fill="#050505"/g, 'fill="#ffffff"').replace(/fill="#111111"/g, 'fill="#ffffff"');
      baseText = baseText.replace(/xmlns:[a-zA-Z0-9]+="[^"]*"/g, '');
      baseText = baseText.replace(/\b[a-zA-Z0-9_-]+:[a-zA-Z0-9_-]+=\"[^\"]*\"/g, '');
      // write derived white svg (overwrite) so tooling can use it if present
      fs.writeFileSync(whiteSvgPath, baseText, 'utf8');
      console.log('Wrote derived white SVG to', whiteSvgPath);
    }
  } catch (err) {
    console.warn('Could not derive logo-white.svg:', err.message || err);
  }

  for (const name of variants) {
    const svgPath = path.join(publicDir, `${name}.svg`);
    if (!fs.existsSync(svgPath)) {
      console.warn(`SVG not found, skipping: ${svgPath}`);
      continue;
    }

    // We'll write per-width outputs like logo-320.png and also copy the largest as un-suffixed filenames for compatibility
    const pngOut = (w) => path.join(publicDir, `${name}-${w}.png`);
    const webpOut = (w) => path.join(publicDir, `${name}-${w}.webp`);

    try {
      let buffer = fs.readFileSync(svgPath);
      // sanitize SVG: remove XML prolog and DOCTYPE which can cause some parsers to fail
      try {
        const text = buffer.toString('utf8');
        const cleaned = text.replace(/<\?xml[^>]*\?>/g, '').replace(/<!DOCTYPE[^>]*>/g, '');
        buffer = Buffer.from(cleaned, 'utf8');
      } catch {
        // if any issue, fall back to raw buffer
      }

      // If this is the white variant, try deriving it programmatically from the base logo
      // This helps avoid malformed or editor-specific SVG constructs in separate files.
      if (name === 'logo-white') {
        try {
          const baseSvgPath = path.join(publicDir, 'logo.svg');
          if (fs.existsSync(baseSvgPath)) {
            let baseText = fs.readFileSync(baseSvgPath, 'utf8');
            baseText = baseText.replace(/<\?xml[^>]*\?>/g, '').replace(/<!DOCTYPE[^>]*>/g, '');
            // Replace common dark fills with white. Add additional replacements if your source uses different colors.
            baseText = baseText.replace(/fill="#000000"/g, 'fill="#ffffff"').replace(/fill="#000"/g, 'fill="#ffffff"').replace(/fill="#050505"/g, 'fill="#ffffff"').replace(/fill="#111111"/g, 'fill="#ffffff"');
            // Remove vendor-specific namespaces and namespaced attributes that can trip parsers
            baseText = baseText.replace(/xmlns:[a-zA-Z0-9]+="[^"]*"/g, '');
            // remove namespaced attributes like vectornator:layerName="..."
            baseText = baseText.replace(/\b[a-zA-Z0-9_-]+:[a-zA-Z0-9_-]+=\"[^\"]*\"/g, '');
            buffer = Buffer.from(baseText, 'utf8');
          }
        } catch {
          // if deriving fails, continue and try the file as-is (or fallback later)
          // console.warn('Deriving white SVG failed:', deriveErr);
        }
      }

      // generate for each target width
      for (const w of widths) {
        await sharp(buffer).resize({ width: w }).png({ quality: 90 }).toFile(pngOut(w));
        await sharp(buffer).resize({ width: w }).webp({ quality: 85 }).toFile(webpOut(w));
        console.log(`Generated ${pngOut(w)} and ${webpOut(w)}`);
      }

      // Copy the largest generated raster to un-suffixed filenames for compatibility (e.g., logo.png -> largest)
      const largest = Math.max(...widths);
      const pngLargest = pngOut(largest);
      const webpLargest = webpOut(largest);
      const pngDefault = path.join(publicDir, `${name}.png`);
      const webpDefault = path.join(publicDir, `${name}.webp`);
      if (fs.existsSync(pngLargest)) fs.copyFileSync(pngLargest, pngDefault);
      if (fs.existsSync(webpLargest)) fs.copyFileSync(webpLargest, webpDefault);
      console.log(`Wrote default raster ${pngDefault} and ${webpDefault}`);
    } catch {
      console.warn('SVG conversion failed for', svgPath, '— attempting fallback using raster logo');
      // Fallback: if this is the white variant and we have a generated raster for the base logo,
      // create a tinted (white) version from the existing logo.png
      try {
        const baseRaster = path.join(publicDir, 'logo.png');
        if (fs.existsSync(baseRaster)) {
          for (const w of widths) {
            const outPng = path.join(publicDir, `${name}-${w}.png`);
            const outWebp = path.join(publicDir, `${name}-${w}.webp`);
            await sharp(baseRaster).resize({ width: w }).tint({ r: 255, g: 255, b: 255 }).png({ quality: 90 }).toFile(outPng);
            await sharp(baseRaster).resize({ width: w }).tint({ r: 255, g: 255, b: 255 }).webp({ quality: 85 }).toFile(outWebp);
            console.log(`Fallback generated ${outPng} and ${outWebp} from ${baseRaster}`);
          }
          // copy largest to defaults
          const largest = Math.max(...widths);
          const pngLargest = path.join(publicDir, `${name}-${largest}.png`);
          const webpLargest = path.join(publicDir, `${name}-${largest}.webp`);
          const pngDefault = path.join(publicDir, `${name}.png`);
          const webpDefault = path.join(publicDir, `${name}.webp`);
          if (fs.existsSync(pngLargest)) fs.copyFileSync(pngLargest, pngDefault);
          if (fs.existsSync(webpLargest)) fs.copyFileSync(webpLargest, webpDefault);
          console.log(`Wrote default raster ${pngDefault} and ${webpDefault}`);
        } else {
          console.error('Fallback raster not found:', baseRaster);
        }
      } catch (fallbackErr) {
        console.error('Fallback generation failed for', svgPath, fallbackErr);
      }
    }
  }
}

generate().catch((e) => {
  console.error(e);
  process.exit(1);
});
