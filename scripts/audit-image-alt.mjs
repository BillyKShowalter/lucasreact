#!/usr/bin/env node

/**
 * Image Alt Text Audit Script
 *
 * This script scans all TypeScript/TSX files in the project to find
 * images that may be missing descriptive alt text.
 *
 * Usage: node scripts/audit-image-alt.mjs
 */

import { readdir, readFile } from "fs/promises";
import { join, relative } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Directories to scan
const SCAN_DIRS = ["app", "components", "lib"];
const ROOT_DIR = join(__dirname, "..");

// Patterns to match image usage
const IMAGE_PATTERNS = [
  // Next.js Image component
  /<Image\s+([^>]*?)\s*\/?>/gis,
  // Regular img tag
  /<img\s+([^>]*?)\s*\/?>/gis,
];

// Pattern to extract alt attribute
const ALT_PATTERN = /alt\s*=\s*["']([^"']*?)["']/i;

// Pattern to check if alt is a template literal (dynamic)
const ALT_TEMPLATE_PATTERN = /alt\s*=\s*\{/i;

// Files to exclude from scanning
const EXCLUDE_PATTERNS = [
  /\.test\.tsx?$/,
  /\.spec\.tsx?$/,
  /node_modules/,
  /\.next/,
  /dist/,
];

// Common placeholder alt texts that should be replaced
const PLACEHOLDER_ALTS = [
  "",
  "image",
  "img",
  "photo",
  "picture",
  "placeholder",
  "untitled",
  "null",
  "undefined",
  "todo",
  "fixme",
];

/**
 * Check if a file should be excluded from scanning
 */
function shouldExclude(filePath) {
  return EXCLUDE_PATTERNS.some((pattern) => pattern.test(filePath));
}

/**
 * Get all TypeScript/TSX files recursively
 */
async function getFiles(dir) {
  const files = [];

  try {
    const entries = await readdir(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = join(dir, entry.name);

      if (entry.isDirectory()) {
        if (!entry.name.startsWith(".") && entry.name !== "node_modules") {
          files.push(...(await getFiles(fullPath)));
        }
      } else if (entry.isFile() && /\.(tsx?|jsx?)$/.test(entry.name)) {
        if (!shouldExclude(fullPath)) {
          files.push(fullPath);
        }
      }
    }
  } catch (error) {
    // Ignore errors from unreadable directories
  }

  return files;
}

/**
 * Find the line number for a given position in content
 */
function getLineNumber(content, position) {
  const beforeMatch = content.substring(0, position);
  const lines = beforeMatch.split("\n");
  return {
    line: lines.length,
    column: lines[lines.length - 1].length + 1,
  };
}

/**
 * Extract context around a position
 */
function getContext(content, position, contextLength = 60) {
  const start = Math.max(0, position - contextLength / 2);
  const end = Math.min(content.length, position + contextLength / 2);
  let context = content.substring(start, end);

  if (start > 0) context = "..." + context;
  if (end < content.length) context = context + "...";

  return context.replace(/\n/g, " ").trim();
}

/**
 * Analyze an image match for alt text issues
 */
function analyzeImageMatch(match, position, content, filePath) {
  const altMatch = match.match(ALT_PATTERN);
  const hasAltTemplate = ALT_TEMPLATE_PATTERN.test(match);

  // Check if alt attribute exists
  if (!altMatch && !hasAltTemplate) {
    // Check if it's a decorative image (might have aria-hidden or role="presentation")
    if (
      /aria-hidden\s*=\s*["']true["']/i.test(match) ||
      /role\s*=\s*["']presentation["']/i.test(match)
    ) {
      return null; // Decorative image, no alt needed
    }

    return {
      file: relative(ROOT_DIR, filePath),
      line: getLineNumber(content, position).line,
      column: getLineNumber(content, position).column,
      type: "missing",
      context: getContext(content, position),
      suggestion:
        'Add descriptive alt text or mark as decorative with aria-hidden="true"',
    };
  }

  // Check alt text content
  if (altMatch) {
    const altText = altMatch[1].trim().toLowerCase();

    // Empty alt text
    if (altText === "") {
      // Check if it's likely decorative
      if (
        /aria-hidden\s*=\s*["']true["']/i.test(match) ||
        /role\s*=\s*["']presentation["']/i.test(match)
      ) {
        return null; // Properly marked decorative image
      }

      return {
        file: relative(ROOT_DIR, filePath),
        line: getLineNumber(content, position).line,
        column: getLineNumber(content, position).column,
        type: "empty",
        context: getContext(content, position),
        suggestion:
          'If decorative, add aria-hidden="true". If informative, add descriptive alt text.',
      };
    }

    // Placeholder alt text
    if (PLACEHOLDER_ALTS.includes(altText)) {
      return {
        file: relative(ROOT_DIR, filePath),
        line: getLineNumber(content, position).line,
        column: getLineNumber(content, position).column,
        type: "placeholder",
        context: getContext(content, position),
        suggestion: `Replace "${altText}" with a descriptive alt text that explains the image content.`,
      };
    }

    // Alt text too long (over 125 characters is generally too long)
    if (altText.length > 125) {
      return {
        file: relative(ROOT_DIR, filePath),
        line: getLineNumber(content, position).line,
        column: getLineNumber(content, position).column,
        type: "too-long",
        context: getContext(content, position),
        suggestion: `Alt text is ${altText.length} characters. Consider shortening to under 125 characters.`,
      };
    }
  }

  return null;
}

/**
 * Scan a single file for image alt text issues
 */
async function scanFile(filePath) {
  try {
    const content = await readFile(filePath, "utf-8");
    const issues = [];
    let imageCount = 0;

    for (const pattern of IMAGE_PATTERNS) {
      pattern.lastIndex = 0;
      let match;

      while ((match = pattern.exec(content)) !== null) {
        imageCount++;
        const issue = analyzeImageMatch(
          match[0],
          match.index,
          content,
          filePath
        );
        if (issue) {
          issues.push(issue);
        }
      }
    }

    return { images: imageCount, issues };
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return { images: 0, issues: [] };
  }
}

/**
 * Generate a summary report
 */
function generateReport(result) {
  const lines = [];

  lines.push(
    "╔══════════════════════════════════════════════════════════════╗"
  );
  lines.push("║           IMAGE ALT TEXT AUDIT REPORT                      ║");
  lines.push(
    "╚══════════════════════════════════════════════════════════════╝"
  );
  lines.push("");
  lines.push(`📁 Files scanned: ${result.filesScanned}`);
  lines.push(`🖼️  Total images found: ${result.totalImages}`);
  lines.push(`⚠️  Issues found: ${result.issues.length}`);
  lines.push("");

  if (result.issues.length === 0) {
    lines.push("✅ All images have proper alt text!");
    return lines.join("\n");
  }

  // Group issues by type
  const issuesByType = new Map();
  for (const issue of result.issues) {
    const type = issue.type;
    if (!issuesByType.has(type)) {
      issuesByType.set(type, []);
    }
    issuesByType.get(type).push(issue);
  }

  lines.push("─── Issues by Type ───────────────────────────────────────────");
  lines.push("");

  const typeLabels = {
    missing: { label: "Missing Alt Text", severity: "🔴 HIGH" },
    empty: {
      label: "Empty Alt Text (not marked decorative)",
      severity: "🟡 MEDIUM",
    },
    placeholder: { label: "Placeholder Alt Text", severity: "🟠 MEDIUM" },
    "too-long": { label: "Alt Text Too Long", severity: "🔵 LOW" },
  };

  for (const [type, issues] of issuesByType.entries()) {
    const info = typeLabels[type] || { label: type, severity: "" };
    lines.push(`${info.severity} ${info.label} (${issues.length})`);
    lines.push("");

    for (const issue of issues) {
      lines.push(`  📄 ${issue.file}:${issue.line}:${issue.column}`);
      lines.push(`     ${issue.context}`);
      lines.push(`     💡 ${issue.suggestion}`);
      lines.push("");
    }
  }

  lines.push("─── Recommendations ──────────────────────────────────────────");
  lines.push("");
  lines.push(
    "1. Missing alt text: Add descriptive text that conveys the image content"
  );
  lines.push(
    '2. Decorative images: Use aria-hidden="true" or role="presentation"'
  );
  lines.push("3. Keep alt text concise (under 125 characters when possible)");
  lines.push('4. Avoid redundant phrases like "image of" or "picture of"');
  lines.push(
    "5. For complex images, consider using longdesc or figure/figcaption"
  );

  return lines.join("\n");
}

/**
 * Main audit function
 */
async function runAudit() {
  console.log("🔍 Starting image alt text audit...\n");

  const allFiles = [];

  // Collect all files to scan
  for (const dir of SCAN_DIRS) {
    const dirPath = join(ROOT_DIR, dir);
    allFiles.push(...(await getFiles(dirPath)));
  }

  if (allFiles.length === 0) {
    console.log("No files found to scan.");
    return;
  }

  let totalImages = 0;
  const allIssues = [];

  // Scan each file
  for (const file of allFiles) {
    const result = await scanFile(file);
    totalImages += result.images;
    allIssues.push(...result.issues);
  }

  const scanResult = {
    totalImages,
    issues: allIssues,
    filesScanned: allFiles.length,
  };

  // Generate and print report
  const report = generateReport(scanResult);
  console.log(report);

  // Write report to file
  const reportPath = join(ROOT_DIR, "alt-text-audit-report.md");
  const fs = await import("fs/promises");
  await fs.writeFile(reportPath, report);
  console.log(`\n📝 Full report saved to: ${reportPath}`);

  // Exit with error code if issues found
  if (allIssues.length > 0) {
    process.exit(1);
  }
}

// Run the audit
runAudit().catch(console.error);
