import fs from "fs/promises";
import path from "path";

const repoRoot = path.join(
  path.dirname(new URL(import.meta.url).pathname),
  "..",
);
const publicDir = path.join(repoRoot, "public");
const searchDirs = [
  "app",
  "components",
  "lib",
  "scripts",
  "public",
  "tailwind.config.js",
  "next.config.ts",
  "package.json",
];
const assetExtensions = [
  ".png",
  ".jpg",
  ".jpeg",
  ".svg",
  ".webp",
  ".gif",
  ".avif",
  ".mp4",
  ".webm",
  ".ico",
];

async function readAllFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === ".git") continue;
      files.push(...(await readAllFiles(fullPath)));
    } else {
      files.push(fullPath);
    }
  }

  return files;
}

async function collectSearchFiles() {
  const files = [];
  for (const dirOrFile of searchDirs) {
    const absolute = path.join(repoRoot, dirOrFile);
    try {
      const stat = await fs.stat(absolute);
      if (stat.isDirectory()) {
        const dirFiles = await readAllFiles(absolute);
        files.push(...dirFiles);
      } else if (stat.isFile()) {
        files.push(absolute);
      }
    } catch {
      // ignore missing paths
    }
  }
  return files.filter((file) => !file.includes("node_modules"));
}

async function collectPublicAssets(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const assets = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      assets.push(...(await collectPublicAssets(fullPath)));
      continue;
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (assetExtensions.includes(ext)) {
      assets.push(fullPath);
    }
  }

  return assets;
}

function buildReferencePatterns(filePath) {
  const relativePath = path.relative(publicDir, filePath).replace(/\\/g, "/");
  const patterns = [
    new RegExp(escapeRegExp(relativePath)),
    new RegExp(escapeRegExp(`/${relativePath}`)),
    new RegExp(escapeRegExp(path.basename(relativePath))),
  ];
  return patterns;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function getFileContents(filePaths) {
  const contents = new Map();
  for (const filePath of filePaths) {
    try {
      contents.set(filePath, await fs.readFile(filePath, "utf8"));
    } catch {
      // ignore unreadable files
    }
  }
  return contents;
}

async function run() {
  const searchFiles = await collectSearchFiles();
  const searchContents = await getFileContents(searchFiles);
  const assets = await collectPublicAssets(publicDir);

  const orphaned = [];

  for (const assetPath of assets) {
    const searchPatterns = buildReferencePatterns(assetPath);
    const isReferenced = [...searchContents.values()].some((content) =>
      searchPatterns.some((pattern) => pattern.test(content)),
    );

    if (!isReferenced) {
      const relativeAsset = path
        .relative(repoRoot, assetPath)
        .replace(/\\/g, "/");
      orphaned.push(relativeAsset);
    }
  }

  if (!orphaned.length) {
    console.log("No orphaned public assets found.");
    return;
  }

  console.log("Orphaned public assets detected:");
  orphaned.forEach((asset) => console.log(`- ${asset}`));
  console.log("");
  console.log(
    "These assets are not referenced anywhere in app, components, lib, scripts, or config files.",
  );
  console.log(
    "Review them before deleting. If you want to remove them automatically, rerun with the --delete flag.",
  );

  if (process.argv.includes("--delete")) {
    for (const assetPath of assets) {
      const relativeAsset = path
        .relative(repoRoot, assetPath)
        .replace(/\\/g, "/");
      if (orphaned.includes(relativeAsset)) {
        await fs.unlink(assetPath);
        console.log(`Deleted ${relativeAsset}`);
      }
    }
    console.log("Deleted orphaned assets.");
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
