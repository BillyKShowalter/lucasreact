import fs from 'fs';
import path from 'path';

type SrcsetEntry = {
  webp?: string;
  fallback?: string;
};

let manifest: Record<string, SrcsetEntry> | undefined;

function loadManifest(): Record<string, SrcsetEntry> {
  if (manifest) return manifest;
  const manifestPath = path.join(process.cwd(), 'public', 'images', 'srcsets.json');
  try {
    const raw = fs.readFileSync(manifestPath, 'utf8');
    manifest = JSON.parse(raw) as Record<string, SrcsetEntry>;
  } catch {
    // gracefully degrade to empty manifest
    manifest = {};
  }
  return manifest;
}

export function getSrcsetsFor(filename: string): SrcsetEntry | null {
  const m = loadManifest();
  return m[filename] ?? null;
}

export default getSrcsetsFor;
