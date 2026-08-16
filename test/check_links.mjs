#!/usr/bin/env node
// Zero-dependency internal link checker for this repo.
// Walks every .md and .html file, extracts local (non-http) links,
// and confirms each one resolves to a real file on disk.
//
// Usage: node test/check_links.mjs

import { readdirSync, statSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, resolve, extname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const IGNORE_DIRS = new Set([".git", "node_modules", ".github"]);
const TEXT_EXTS = new Set([".md", ".html"]);

// Matches the `](target)` tail of any Markdown link or image — deliberately not
// anchored to a leading `[text]`, because nested badge syntax like
// `[![alt](badge-img)](target)` has two `](...)` tails but only one leading `[`
// that a stricter regex would consume, silently dropping the real target link.
const MD_LINK_RE = /\]\(([^)]+)\)/g;
const HTML_HREF_RE = /(?:href|src)="([^"]+)"/g;

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    if (IGNORE_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      walk(full, files);
    } else if (TEXT_EXTS.has(extname(entry))) {
      files.push(full);
    }
  }
  return files;
}

function extractLinks(content, isHtml) {
  const re = isHtml ? HTML_HREF_RE : MD_LINK_RE;
  const links = [];
  let match;
  while ((match = re.exec(content)) !== null) {
    links.push(match[1]);
  }
  return links;
}

function isLocal(link) {
  if (!link) return false;
  if (/^[a-z]+:\/\//i.test(link)) return false; // http(s)://, mailto:, etc.
  if (link.startsWith("#")) return false; // in-page anchor
  if (link.startsWith("//")) return false; // protocol-relative
  return true;
}

function stripAnchorAndQuery(link) {
  return link.split("#")[0].split("?")[0];
}

const files = walk(ROOT);
let broken = 0;
let checked = 0;

for (const file of files) {
  const content = readFileSync(file, "utf-8");
  const isHtml = extname(file) === ".html";
  const links = extractLinks(content, isHtml);

  for (const rawLink of links) {
    if (!isLocal(rawLink)) continue;
    const cleanLink = stripAnchorAndQuery(rawLink);
    if (!cleanLink) continue; // pure anchor, already filtered, but just in case

    checked++;
    const target = cleanLink.startsWith("/")
      ? join(ROOT, cleanLink)
      : resolve(dirname(file), cleanLink);

    if (!existsSync(target)) {
      broken++;
      console.error(`BROKEN: ${file.replace(ROOT + "\\", "").replace(ROOT + "/", "")} -> ${rawLink}`);
    }
  }
}

console.log(`\nChecked ${checked} local links across ${files.length} files.`);
if (broken > 0) {
  console.error(`${broken} broken link(s) found.`);
  process.exit(1);
} else {
  console.log("No broken links found.");
  process.exit(0);
}
