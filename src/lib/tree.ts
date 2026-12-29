// Where each note sits in the Tree section. Time runs left to right. The trunk
// is the first frozen contract's own line; everything else branches off above
// or below it, grouped by topic.
//
// A note hangs from the first id in its `after:`; any further ones are drawn as
// dashed cross-links, because a note can have several causes. Every note has an
// x of its own, so a branch never runs through a note it has nothing to do with.

import { NOTES, type Note } from "./history";

export const ROOT = "release.v2/01-first-contract";

/** Topics from the trunk outward. One named in neither list goes below. */
const ABOVE = ["release.v2", "blossom", "relays"];
const BELOW = ["labels.v1", "feed.v1", "clip.v1", "portability"];

export interface Size {
  /** Least distance between two notes. */
  step: number;
  /** Room kept to the right of a note on its own line, for its label. */
  label: number;
  lane: number;
  /** Corner radius where a branch turns. */
  bend: number;
  left: number;
}

export interface Placed {
  note: Note;
  x: number;
  y: number;
  /** Something grew out of it. */
  leads: boolean;
  root: boolean;
}

export interface Edge {
  from: string;
  to: string;
  path: string;
  kind: "trunk" | "branch" | "cross";
}

export interface Tree {
  nodes: Placed[];
  edges: Edge[];
  bands: { topic: string; y: number; height: number }[];
  dates: { date: string; x: number; width: number }[];
  width: number;
  height: number;
  trunkY: number;
}

interface Line {
  topic: string;
  notes: Note[];
}

const byId = new Map(NOTES.map((n) => [n.id, n]));

// Oldest first and causes before effects, also within one day.
const depths = new Map<string, number>();
const depth = (n: Note): number => {
  const known = depths.get(n.id);
  if (known !== undefined) return known;
  depths.set(n.id, 0); // a loop would be a mistake in the notes; don't hang on it
  const d = Math.max(0, ...n.after.map((a) => (byId.has(a) ? depth(byId.get(a)!) + 1 : 0)));
  depths.set(n.id, d);
  return d;
};
const ORDER = [...NOTES].sort((a, b) => a.date.localeCompare(b.date) || depth(a) - depth(b) || a.id.localeCompare(b.id));
const rank = new Map(ORDER.map((n, i) => [n.id, i]));

/** Cut the notes into lines. A line carries on to the child in the same topic
 *  whose own descendants reach furthest; its other children start new lines. */
function toLines(): Line[] {
  const kids = (n: Note) => ORDER.filter((k) => k.after[0] === n.id && k.topic === n.topic);
  const reach = new Map<string, number>();
  for (const n of [...ORDER].reverse()) reach.set(n.id, Math.max(rank.get(n.id)!, ...kids(n).map((k) => reach.get(k.id)!)));
  const lines: Line[] = [];
  const used = new Set<string>();
  for (const n of ORDER) {
    if (used.has(n.id)) continue;
    const line: Line = { topic: n.topic, notes: [] };
    for (let at: Note | undefined = n; at; at = kids(at).sort((a, b) => reach.get(b.id)! - reach.get(a.id)!)[0]) {
      line.notes.push(at);
      used.add(at.id);
    }
    lines.push(line);
  }
  return lines;
}
const LINES = toLines();

export function layout(size: Size): Tree {
  const lineOf = new Map(LINES.flatMap((l) => l.notes.map((n) => [n.id, l] as const)));
  const x = new Map<string, number>();
  const lastOn = new Map<Line, number>();
  let prev = size.left - size.step;
  for (const n of ORDER) {
    const line = lineOf.get(n.id)!;
    prev = Math.max(prev + size.step, (lastOn.get(line) ?? -Infinity) + size.label);
    x.set(n.id, prev);
    lastOn.set(line, prev);
  }
  const width = Math.max(...lastOn.values()) + size.label + size.step;

  // Pack each topic's lines into as few lanes as fit, nearest the trunk first.
  const trunk = lineOf.get(ROOT) ?? LINES[0];
  const laneOf = new Map<Line, number>();
  const pack = (topic: string) => {
    const lanes: [number, number][][] = [];
    for (const l of LINES) {
      if (l.topic !== topic || l === trunk) continue;
      const from = x.get(l.notes[0].after[0]) ?? x.get(l.notes[0].id)!;
      const to = lastOn.get(l)! + size.label;
      let i = lanes.findIndex((taken) => taken.every(([a, b]) => to <= a || from >= b));
      if (i < 0) i = lanes.push([]) - 1;
      lanes[i].push([from, to]);
      laneOf.set(l, i);
    }
    return lanes.length;
  };

  const topics = [...new Set(ORDER.map((n) => n.topic))];
  const below = [...BELOW, ...topics.filter((t) => !ABOVE.includes(t) && !BELOW.includes(t))];
  const y = new Map<Line, number>([[trunk, 0]]);
  const bands: Tree["bands"] = [];
  const stack = (list: string[], dir: 1 | -1) => {
    let used = dir === 1 ? 1 : 0;
    for (const topic of list) {
      const count = pack(topic);
      if (count === 0) continue;
      const first = used;
      for (const [l, i] of laneOf) if (l.topic === topic) y.set(l, dir === 1 ? first + i : -(first + i + 1));
      used += count;
      bands.push({ topic, y: dir === 1 ? first : -used, height: count });
    }
    return used;
  };
  const up = stack(ABOVE, -1);
  const down = stack(below, 1);
  // The trunk belongs to its topic's band, which sits right above it.
  const own = bands.find((b) => b.topic === trunk.topic);
  if (own) own.height += 1;
  else bands.push({ topic: trunk.topic, y: 0, height: 1 });

  const top = (lane: number) => (lane + up) * size.lane;
  const at = (id: string) => ({ x: x.get(id)!, y: top(y.get(lineOf.get(id)!)!) + size.lane * 0.3 });

  const edges: Edge[] = [];
  for (const n of ORDER) {
    const c = at(n.id);
    n.after.forEach((id, i) => {
      if (!byId.has(id)) return;
      const p = at(id);
      const same = lineOf.get(id) === lineOf.get(n.id);
      let path: string;
      if (i > 0) {
        const mid = (p.x + c.x) / 2;
        path = `M${p.x} ${p.y}C${mid} ${p.y} ${mid} ${c.y} ${c.x} ${c.y}`;
      } else if (p.y === c.y) {
        path = `M${p.x} ${p.y}H${c.x}`;
      } else {
        path = `M${p.x} ${p.y}V${c.y - Math.sign(c.y - p.y) * size.bend}Q${p.x} ${c.y} ${p.x + size.bend} ${c.y}H${c.x}`;
      }
      edges.push({ from: id, to: n.id, path, kind: i > 0 ? "cross" : same && lineOf.get(id) === trunk ? "trunk" : "branch" });
    });
  }

  const dates: Tree["dates"] = [];
  for (const n of ORDER) if (dates[dates.length - 1]?.date !== n.date) dates.push({ date: n.date, x: x.get(n.id)!, width: 0 });
  dates.forEach((d, i) => (d.width = (dates[i + 1]?.x ?? width) - d.x));

  const parents = new Set(NOTES.flatMap((n) => n.after));
  return {
    nodes: ORDER.map((note) => ({ note, ...at(note.id), leads: parents.has(note.id), root: note.id === ROOT })),
    edges,
    bands: bands.map((b) => ({ topic: b.topic, y: top(b.y), height: b.height * size.lane })),
    dates,
    width,
    height: (up + down) * size.lane,
    trunkY: at(trunk.notes[0].id).y,
  };
}

/** A note and everything it grew out of, all the way back. */
export function lineage(id: string | null): Set<string> {
  const seen = new Set<string>();
  const walk = (i: string) => {
    if (seen.has(i) || !byId.has(i)) return;
    seen.add(i);
    byId.get(i)!.after.forEach(walk);
  };
  if (id) walk(id);
  return seen;
}

/** The layout at a zoom; the two directions may differ. */
export const sized = (zx: number, zy: number): Size => ({
  step: 60 * zx,
  label: 148 * zx,
  lane: 66 * zy,
  bend: 10 * Math.min(1, zx, zy),
  left: 96,
});

/** Topics that are wire contracts; the others run alongside them. */
export const CONTRACTS = ["release.v2", "labels.v1", "feed.v1", "clip.v1"];

/** A topic's colour is `--c-thread-<name without its version>` in index.css. */
export const threadColour = (id: string) => {
  const topic = byId.get(id)?.topic ?? "";
  return `rgb(var(--c-thread-${topic.replace(/\..*/, "")}, var(--c-muted)))`;
};

/** The apps by what they share with each other, not one colour each. */
export const APP_GROUPS = [
  {
    name: "catalogue",
    apps: ["ndisc", "glmps", "nview"],
    shares: "ndisc publishes releases, labels and the feed; the others read them from the relay",
    colour: "rgb(var(--c-group-1))",
  },
  {
    name: "clips",
    apps: ["ntree", "nsmpl"],
    shares: "publish clips and samples (kind 1063), and read ndisc's exported files",
    colour: "rgb(var(--c-group-2))",
  },
  {
    name: "player",
    apps: ["nplay"],
    shares: "reads files the others leave on the machine, and the feed; publishes nothing",
    colour: "rgb(var(--c-group-3))",
  },
  {
    name: "outside the catalogue",
    apps: ["nsign", "nbridge", "nchat", "nid", "nping"],
    shares: "signing, messages, identity and relay tests; none of them carries catalogue data",
    colour: "rgb(var(--c-group-other))",
  },
];

export const groupsOf = (id: string) => APP_GROUPS.filter((g) => byId.get(id)?.apps.some((a) => g.apps.includes(a)));
