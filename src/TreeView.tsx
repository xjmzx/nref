import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Maximize2, Minimize2, Minus, Plus } from "lucide-react";
import { cn } from "./lib/cn";
import { APP_GROUPS, CONTRACTS, ROOT, groupsOf, layout, lineage, sized, threadColour, type Tree } from "./lib/tree";
import { useStored } from "./lib/ui";
import { Chip } from "./components/bits";

const COLOURS = ["threads", "apps", "none"] as const;
const RULER = 44;
const MIN = 0.15;
const MAX = 1.6;
/** Zoom from which the title boxes show, and the plain one-line titles. */
const BOXES = 0.9;
const LINES = 0.5;

const FULL = layout(sized(1, 1));
const LEFT = sized(1, 1).left;

/** The changes as a branching timeline. Notes the filters leave out are dimmed
 *  and not removed, so the branches still join up. */
export default function TreeView({
  selected,
  onSelect,
  matches,
  topic,
  onTopic,
  full,
  onFull,
}: {
  selected: string | null;
  onSelect: (id: string) => void;
  matches: Set<string>;
  topic: string;
  onTopic: (topic: string) => void;
  /** Fill the window, without the list. */
  full: boolean;
  onFull: (full: boolean) => void;
}) {
  const [colour, setColour] = useStored<(typeof COLOURS)[number]>("nref.treeColour", "threads", COLOURS);
  // "fit", or a number as text.
  const [zoom, setZoom] = useStored<string>("nref.treeZoom", "fit");
  const [group, setGroup] = useState<string | null>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const scroller = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const measure = () => setBox({ w: el.offsetWidth, h: el.offsetHeight });
    measure();
    const seen = new ResizeObserver(measure);
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  // Fit stretches each way on its own, so the whole tree fills the pane.
  const fit = !(Number(zoom) >= MIN);
  const clamp = (z: number) => Math.min(MAX, Math.max(0.05, z));
  const zx = fit ? clamp((box.w - LEFT) / (FULL.width - LEFT)) : Math.min(MAX, Number(zoom));
  const zy = fit ? clamp((box.h - RULER) / FULL.height) : zx;
  const tree = useMemo(() => layout(sized(zx, zy)), [zx, zy]);
  const small = Math.min(zx, zy);
  const text = small >= BOXES ? "box" : small >= LINES ? "line" : "none";
  const dot = Math.min(1, Math.max(0.5, small * 1.9));

  // Keep the point under the cursor (or the middle) in place while zooming.
  const hold = useRef<{ x: number; y: number; zx: number; zy: number } | null>(null);
  const zoomTo = useCallback(
    (z: number, px?: number, py?: number) => {
      const el = scroller.current;
      if (!el) return;
      hold.current = { x: px ?? el.clientWidth / 2, y: py ?? (el.clientHeight + RULER) / 2, zx, zy };
      setZoom(String(Math.min(MAX, Math.max(MIN, z))));
    },
    [setZoom, zx, zy],
  );
  useLayoutEffect(() => {
    const el = scroller.current;
    const h = hold.current;
    hold.current = null;
    if (!el || !h) return;
    el.scrollLeft = LEFT + (el.scrollLeft + h.x - LEFT) * (zx / h.zx) - h.x;
    el.scrollTop = (el.scrollTop + h.y - RULER) * (zy / h.zy) + RULER - h.y;
  }, [zx, zy]);

  // Not onWheel: React's is passive, and this has to stop the page scrolling.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomTo(zx * Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * 0.004), e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomTo, zx]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "+" || e.key === "=") zoomTo(zx * 1.25);
      else if (e.key === "-") zoomTo(zx / 1.25);
      else if (e.key === "f") onFull(!full);
      else if (e.key === "Escape" && full) onFull(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomTo, zx, full, onFull]);

  // Bring a newly picked note into view, unless it comfortably is already.
  const now = useRef<Tree>(tree);
  now.current = tree;
  const reveal = useCallback((id: string | null, always = false) => {
    const el = scroller.current;
    const n = now.current.nodes.find((p) => p.note.id === id);
    if (!el || !n) return;
    const x = n.x - el.scrollLeft;
    const y = n.y + RULER - el.scrollTop;
    if (!always && x > 90 && x < el.clientWidth - 160 && y > RULER + 10 && y < el.clientHeight - 60) return;
    el.scrollTo({ left: n.x - el.clientWidth / 2, top: n.y + RULER - el.clientHeight / 2 });
  }, []);
  // The pane also changes height when a note opens under it.
  useEffect(() => reveal(selected), [selected, box, reveal]);

  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);

  const back = useMemo(() => lineage(selected), [selected]);
  const onward = useMemo(() => new Set(tree.edges.filter((e) => e.from === selected).map((e) => e.to)), [tree, selected]);
  const shows = (id: string) =>
    matches.has(id) && (colour !== "apps" || !group || groupsOf(id).some((g) => g.name === group));
  const paint = (id: string) => (colour === "threads" ? threadColour(id) : "rgb(var(--c-muted))");
  /** Every group a note touches gets an equal share of its dot. */
  const fill = (id: string) => {
    if (colour !== "apps") return paint(id);
    const g = groupsOf(id);
    if (g.length < 2) return g[0]?.colour ?? paint(id);
    const part = 100 / g.length;
    return `conic-gradient(${g.map((x, i) => `${x.colour} ${i * part}% ${(i + 1) * part}%`).join(",")})`;
  };

  // Months where the dates don't fit.
  const days = zx >= 0.75;
  const ruler = days
    ? tree.dates
    : tree.dates.reduce<Tree["dates"]>((out, d) => {
        const last = out[out.length - 1];
        const month = d.date.slice(0, 7);
        if (last?.date === month) last.width += d.width;
        else out.push({ ...d, date: month });
        return out;
      }, []);

  const key = (name: string, tint: string, on: boolean, onClick: () => void, title?: string) => (
    <button
      key={name}
      onClick={onClick}
      title={title}
      aria-pressed={on}
      className={cn("flex items-center gap-1.5 px-1.5 py-0.5 rounded hover:text-fg", on && "bg-surfaceHover text-fg")}
    >
      <span className="w-2 h-2 rounded-full" style={{ background: tint }} />
      {name}
    </button>
  );
  const topicKey = (t: string) =>
    key(t, `rgb(var(--c-thread-${t.replace(/\..*/, "")}, var(--c-muted)))`, topic === t, () => onTopic(topic === t ? "all" : t));
  // In the order they are stacked.
  const topics = [...tree.bands].sort((a, b) => a.y - b.y).map((b) => b.topic);

  return (
    <div className="relative flex-1 min-h-0 flex flex-col">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-3 py-1.5 border-b border-surface/60 text-[11px] text-muted whitespace-nowrap">
        <div className="flex items-center gap-1">
          <Chip on={fit} onClick={() => setZoom("fit")} title="The whole tree at once">
            fit
          </Chip>
          <Chip
            on={zoom === "1"}
            onClick={() => {
              zoomTo(1);
              requestAnimationFrame(() => reveal(selected ?? ROOT, true));
            }}
            title="Large enough to read every title"
          >
            titles
          </Chip>
          <Chip on={false} onClick={() => zoomTo(zx / 1.25)} title="Zoom out  ( - )">
            <Minus size={12} className="my-0.5" aria-label="Zoom out" />
          </Chip>
          <Chip on={false} onClick={() => zoomTo(zx * 1.25)} title="Zoom in  ( + ), or Ctrl and scroll">
            <Plus size={12} className="my-0.5" aria-label="Zoom in" />
          </Chip>
          <Chip on={full} onClick={() => onFull(!full)} title={full ? "Leave full screen  (f or Esc)" : "Full screen  (f)"}>
            {full ? (
              <Minimize2 size={12} className="my-0.5" aria-label="Leave full screen" />
            ) : (
              <Maximize2 size={12} className="my-0.5" aria-label="Full screen" />
            )}
          </Chip>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[10px] uppercase tracking-wider text-muted/70 mr-1">colour</span>
          {COLOURS.map((c) => (
            <Chip key={c} on={colour === c} onClick={() => setColour(c)}>
              {c}
            </Chip>
          ))}
        </div>
        {colour === "threads" && (
          <div className="flex flex-wrap items-center gap-x-1">
            <span className="text-muted/70">contracts</span>
            {topics.filter((t) => CONTRACTS.includes(t)).map(topicKey)}
            <span className="w-px h-3 bg-surfaceHover mx-1" aria-hidden />
            {topics.filter((t) => !CONTRACTS.includes(t)).map(topicKey)}
          </div>
        )}
        {colour === "apps" && (
          <div className="flex flex-wrap items-center gap-x-1">
            {APP_GROUPS.map((g) =>
              key(g.name, g.colour, group === g.name, () => setGroup(group === g.name ? null : g.name), `${g.apps.join(", ")}\n${g.shares}`),
            )}
          </div>
        )}
      </div>
      <div
        ref={scroller}
        className={cn("flex-1 min-h-0", fit ? "overflow-hidden" : "overflow-auto cursor-grab active:cursor-grabbing")}
        onPointerDown={(e) => {
          const el = e.currentTarget;
          const r = el.getBoundingClientRect();
          // Not on a note, and not on a scrollbar.
          if (e.button !== 0 || (e.target as Element).closest("button")) return;
          if (e.clientX - r.left > el.clientWidth || e.clientY - r.top > el.clientHeight) return;
          el.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          e.currentTarget.scrollLeft = d.left - (e.clientX - d.x);
          e.currentTarget.scrollTop = d.top - (e.clientY - d.y);
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <div className="relative select-none" style={{ width: tree.width, height: tree.height + RULER }}>
          <div className="sticky top-0 z-20 bg-bg" style={{ height: RULER }}>
            {ruler.map((d) => (
              <div
                key={d.date}
                title={d.date}
                className="absolute top-1 h-9 border-l border-t border-muted/50 pt-0.5 font-mono text-[11px] leading-tight text-muted overflow-hidden"
                style={{ left: d.x, width: d.width - (days ? 6 : 2), paddingLeft: days ? 6 : 3 }}
              >
                {d.width > 40 && <div className="text-muted/60">{d.date.slice(0, 4)}</div>}
                {d.width > 19 && d.date.slice(5)}
              </div>
            ))}
          </div>

          <div className="absolute inset-x-0" style={{ top: RULER, height: tree.height }}>
            {tree.bands.map((b) => (
              <div key={b.topic} className="absolute inset-x-0 border-t border-surface/70" style={{ top: b.y, height: b.height }}>
                <span className="sticky left-0 z-10 inline-flex items-center px-2 bg-bg/90 rounded-br text-muted text-[11px] leading-[14px]">
                  {b.topic}
                </span>
              </div>
            ))}

            <svg className="absolute inset-0 pointer-events-none" width={tree.width} height={tree.height} fill="none" aria-hidden>
              {tree.edges.map((e) => {
                // Lit: the way back to the root, and one step onward.
                const lit = (back.has(e.from) && back.has(e.to)) || e.from === selected;
                const cross = e.kind === "cross";
                const faint = !shows(e.from) || !shows(e.to) ? 0.12 : selected ? 0.3 : cross ? 0.45 : 0.85;
                return (
                  <path
                    key={`${e.from}>${e.to}`}
                    d={e.path}
                    stroke={paint(cross ? e.from : e.to)}
                    strokeDasharray={cross ? "3 4" : undefined}
                    strokeWidth={(e.kind === "trunk" ? 3.5 : lit ? 2.5 : 1.75) * (small < LINES ? 0.75 : 1)}
                    opacity={lit ? 1 : faint}
                  />
                );
              })}
            </svg>

            {tree.nodes.map(({ note, x, y, leads, root }) => {
              const on = note.id === selected;
              const lit = back.has(note.id) || onward.has(note.id);
              const r = (root ? 12 : leads ? 8 : 5.5) * dot;
              const ring = Math.max(1.5, (root ? 4 : 2.5) * dot);
              const faded = !on && (!shows(note.id) ? "opacity-15" : selected && !lit ? "opacity-50" : "");
              return (
                <button
                  key={note.id}
                  data-node={note.id}
                  onClick={() => onSelect(note.id)}
                  aria-label={`${note.title}, ${note.date}`}
                  aria-pressed={on}
                  className={cn("group absolute text-left hover:z-30 hover:opacity-100 focus-visible:z-30", on && "z-10", faded)}
                  style={{ left: x, top: y }}
                >
                  {/* Never smaller to hit than this, however small the dot. */}
                  <span className="absolute w-3.5 h-3.5 -left-[7px] -top-[7px]" />
                  <span
                    className={cn("absolute rounded-full group-hover:ring-2 ring-fg/70", on && "ring-2 ring-fg")}
                    style={{ width: 2 * r, height: 2 * r, left: -r, top: -r, background: fill(note.id) }}
                  >
                    {leads && (
                      <span className="absolute rounded-full bg-bg flex items-center justify-center" style={{ inset: ring }}>
                        {dot > 0.6 && <span className="w-1.5 h-1.5 rounded-full" style={{ background: fill(note.id) }} />}
                      </span>
                    )}
                  </span>
                  {text === "box" ? (
                    <span
                      className={cn(
                        "absolute rounded border px-1.5 py-0.5 text-[11px] leading-tight line-clamp-3",
                        on ? "bg-surfaceHover border-fg text-fg" : "bg-panel border-surface text-fg/90 group-hover:border-muted group-hover:text-fg",
                      )}
                      style={{ left: 10, top: 8, width: Math.min(150, 148 * zx - 24) }}
                    >
                      {note.title}
                    </span>
                  ) : (
                    <>
                      {text === "line" && (
                        <span className="absolute left-2 top-1.5 truncate text-[10px] leading-tight text-fg/70" style={{ width: 148 * zx - 14 }}>
                          {note.title}
                        </span>
                      )}
                      <span
                        className={cn(
                          "absolute pointer-events-none w-max max-w-[13rem] rounded border border-muted bg-surface px-1.5 py-0.5 text-[11px] leading-tight text-fg hidden group-hover:block group-focus-visible:block",
                          x > tree.width - 230 ? "right-2" : "left-2",
                          y > tree.height - 60 ? "bottom-2" : "top-2",
                        )}
                      >
                        {note.title}
                        <span className="block text-muted">{note.date}</span>
                      </span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
