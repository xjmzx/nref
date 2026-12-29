// The decision notes: history/<topic>/NN-name.md, one per change, bundled at
// build time so they show without any checkout. Frontmatter says what a note is
// about; the body says what changed and why.
//
// Notes name releases and contract checksums, never commit hashes: a history
// rewrite changes every hash after it. scripts/check-notes.mjs enforces the
// frontmatter and keeps private data out.

import yaml from "js-yaml";

export interface Note {
  /** "release.v2/15-sources" */
  id: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  topic: string;
  change: string;
  version?: string;
  /** First 8 characters of the contract file's SHA-256 after this change. */
  sha?: string;
  /** The first release that carried it, e.g. "ndisc v0.19.0". */
  release?: string;
  apps: string[];
  kinds: string[];
  /** Ids of the notes this one grew out of. Empty for a starting point. */
  after: string[];
  /** "<repo>/<path>" under github.com/xjmzx, on main. */
  sources: string[];
  body: string;
  search: string;
}

const files = import.meta.glob("/history/**/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

function parse(path: string, raw: string): Note {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error(`${path}: no frontmatter`);
  // FAILSAFE keeps every scalar a string: a checksum of digits stays text and
  // a date stays as written.
  const f = yaml.load(m[1], { schema: yaml.FAILSAFE_SCHEMA }) as Omit<Note, "id" | "body" | "search">;
  const body = m[2].trim();
  return {
    ...f,
    id: path.replace(/^\/history\//, "").replace(/\.md$/, ""),
    apps: f.apps ?? [],
    kinds: f.kinds ?? [],
    after: f.after ?? [],
    sources: f.sources ?? [],
    body,
    search: [f.title, f.date, f.topic, f.version, f.change, f.sha, f.release, ...(f.apps ?? []), ...(f.kinds ?? []), body]
      .join(" ")
      .toLowerCase(),
  };
}

/** Newest first; within a day, the later-numbered note is the newer. */
export const NOTES: Note[] = Object.entries(files)
  .map(([p, raw]) => parse(p, raw))
  .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));

export const NOTE_BY_ID = new Map(NOTES.map((n) => [n.id, n]));

/** The notes that grew out of this one, oldest first. */
export const ledTo = (id: string) => NOTES.filter((n) => n.after.includes(id)).reverse();

export const sourceUrl = (s: string) => `https://github.com/xjmzx/${s.replace("/", "/blob/main/")}`;
