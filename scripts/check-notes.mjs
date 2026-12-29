// Two checks, run by `make check`:
//
//  1. Every note under history/ has the frontmatter the app needs, and cites
//     releases rather than commit hashes.
//  2. Nothing private is in any tracked or about-to-be-tracked text file. This
//     repo is public: no addresses, emails, keys or home paths.
//
// Words that are private in themselves (a name, a handle) can't be listed here
// without publishing them. Put them one per line in `private-words.local`,
// which .gitignore already covers.
//
//   node scripts/check-notes.mjs           check this repo
//   node scripts/check-notes.mjs <file>…   check only these files, for private data

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import yaml from "js-yaml";

const PRIVATE = [
  ["IP address", /\b(?!127\.0\.0\.1\b|0\.0\.0\.0\b|192\.0\.2\.)(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/],
  ["email address", /\b(?!git@)[\w.%+-]+@(?!users\.noreply\.github\.com|example\.|[23]x\.png)[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}\b/i],
  ["secret key", /\b(?:nsec|ncryptsec)1[a-z0-9]{20,}|\bgh[pousr]_\w{20,}|BEGIN [A-Z ]*PRIVATE KEY/],
  ["bunker address", /bunker:\/\/[0-9a-f]{16,}/i],
  ["home path", /\/(?:home|Users)\/[a-z][\w.-]*/],
];
const words = existsSync("private-words.local")
  ? readFileSync("private-words.local", "utf8").split(/\r?\n/).map((w) => w.trim().toLowerCase()).filter(Boolean)
  : [];

const args = process.argv.slice(2);
const git = (...a) => execFileSync("git", a, { encoding: "utf8" }).split("\0").filter(Boolean);
const files = args.length ? args : git("ls-files", "-z", "--cached", "--others", "--exclude-standard");
const problems = [];

for (const f of files) {
  if (!existsSync(f) || /(^|\/)(package-lock\.json|Cargo\.lock)$|\.(png|ico|icns|svg)$/.test(f)) continue;
  readFileSync(f, "utf8").split("\n").forEach((line, i) => {
    // The value itself stays out of the output, which may end up in a CI log.
    for (const [what, re] of PRIVATE) if (re.test(line)) problems.push(`${f}:${i + 1}: ${what}`);
    if (words.some((w) => line.toLowerCase().includes(w))) problems.push(`${f}:${i + 1}: private word`);
  });
}

const dates = new Map(); // note id -> date
const causes = []; // [file, id, ids it grew out of]
const notes = args.length ? [] : files.filter((f) => /^history\/.+\.md$/.test(f) && existsSync(f));
for (const f of notes) {
  const m = readFileSync(f, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) {
    problems.push(`${f}: no frontmatter`);
    continue;
  }
  let d;
  try {
    d = yaml.load(m[1], { schema: yaml.FAILSAFE_SCHEMA });
  } catch (e) {
    problems.push(`${f}: ${e.reason ?? e}`);
    continue;
  }
  for (const k of ["title", "date", "topic", "change"]) if (typeof d[k] !== "string") problems.push(`${f}: ${k} is missing`);
  for (const k of ["apps", "kinds", "after", "sources"]) if (!Array.isArray(d[k])) problems.push(`${f}: ${k} must be a list`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date ?? "")) problems.push(`${f}: date must be YYYY-MM-DD`);
  const id = f.replace(/^history\//, "").replace(/\.md$/, "");
  dates.set(id, d.date);
  if (Array.isArray(d.after)) causes.push([f, id, d.after]);
  if (!/^## Why/m.test(m[2])) problems.push(`${f}: no "## Why" section`);
  if (/\b(?=[0-9a-f]*\d)(?=[0-9a-f]*[a-f])[0-9a-f]{7,40}\b/.test(m[2])) problems.push(`${f}: looks like a commit hash; name the release instead`);
}

// A cause must be another note, and can't come after its effect.
for (const [f, id, after] of causes)
  for (const c of after) {
    if (c === id || !dates.has(c)) problems.push(`${f}: grew out of "${c}", which isn't another note`);
    else if (dates.get(c) > dates.get(id)) problems.push(`${f}: grew out of "${c}", which is later`);
  }

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${files.length} files clean${notes.length ? `, ${notes.length} notes ok` : ""}`);
