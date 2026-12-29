import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { openUrl } from "@tauri-apps/plugin-opener";
import { cn } from "./lib/cn";
import type { Data } from "./lib/data";
import { NOTES, NOTE_BY_ID, ledTo, sourceUrl, type Note } from "./lib/history";
import { Badge, Chip, ChipRow, Empty, LinkPill, Resizable, SearchBox, Split } from "./components/bits";
import TreeView from "./TreeView";
import { NipDoc, scrollToAnchor } from "./components/NipDoc";

const uniq = (xs: string[]) => [...new Set(xs)].sort();
const TOPICS = uniq(NOTES.map((n) => n.topic));
const APPS = uniq(NOTES.flatMap((n) => n.apps));
const CHANGES = uniq(NOTES.map((n) => n.change));

const HINTS: Record<string, string> = {
  new: "A new contract or version",
  additive: "Something optional was added; old readers ignore it",
  relaxation: "A limit was loosened; every earlier event stays valid",
  rename: "A published name changed",
  "new reader": "Another app began reading it",
  fix: "The apps read it wrongly; the contract didn't change",
  storage: "Where files are kept",
  defaults: "Which relays an app starts with",
  rule: "What an app may or may not publish",
  direction: "Ideas, not decisions",
  appearance: "How it is shown; nothing published changed",
};

export default function HistoryView({
  data,
  tree,
  selected,
  onSelect,
  onNote,
  onKind,
  onNip,
  query,
  setQuery,
  searchRef,
}: {
  data: Data;
  /** Draw the notes as a tree above the open one. */
  tree: boolean;
  selected: string | null;
  onSelect: (id: string | null) => void;
  /** Follow a cause link, so that Back returns here. */
  onNote: (id: string) => void;
  onKind: (key: string) => void;
  onNip: (id: string, anchor?: string) => void;
  query: string;
  setQuery: (q: string) => void;
  searchRef: RefObject<HTMLInputElement | null>;
}) {
  const [topic, setTopic] = useState("all");
  const [app, setApp] = useState("all");
  const [change, setChange] = useState("all");

  const rows = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    return NOTES.filter(
      (n) =>
        (topic === "all" || n.topic === topic) &&
        (app === "all" || n.apps.includes(app)) &&
        (change === "all" || n.change === change) &&
        terms.every((t) => n.search.includes(t)),
    );
  }, [query, topic, app, change]);

  // Full screen covers the app with the tree, and asks the window to go full
  // screen as well. Leaving the section leaves it.
  const [full, setFull] = useState(false);
  useEffect(() => {
    if (!tree) setFull(false);
  }, [tree]);
  useEffect(() => {
    if (!full) return;
    const ask = async (on: boolean) => getCurrentWindow().setFullscreen(on);
    ask(true).catch(() => {});
    return () => void ask(false).catch(() => {});
  }, [full]);

  const matches = useMemo(() => new Set(rows.map((n) => n.id)), [rows]);

  const listRef = useRef<HTMLDivElement>(null);
  const docRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (selected) listRef.current?.querySelector(`[data-id="${selected}"]`)?.scrollIntoView({ block: "nearest" });
    if (docRef.current) docRef.current.scrollTop = 0;
  }, [selected]);

  const move = (delta: number) => {
    if (rows.length === 0) return;
    const i = rows.findIndex((n) => n.id === selected);
    onSelect(rows[Math.min(rows.length - 1, Math.max(0, i < 0 ? 0 : i + delta))].id);
  };

  const filter = (label: string, all: string[], value: string, set: (v: string) => void) =>
    all.length > 1 && (
      <ChipRow label={label}>
        <Chip on={value === "all"} onClick={() => set("all")}>
          all
        </Chip>
        {all.map((v) => (
          <Chip key={v} on={value === v} onClick={() => set(value === v ? "all" : v)} title={HINTS[v]}>
            {v}
          </Chip>
        ))}
      </ChipRow>
    );

  const links = (label: string, notes: Note[]) =>
    notes.length > 0 && (
      <div className="flex flex-wrap items-center gap-1">
        <span className="text-[10px] uppercase tracking-wider text-muted mr-1">{label}</span>
        {notes.map((n) => (
          <LinkPill key={n.id} onClick={() => onNote(n.id)} title={`${n.date} · ${n.topic}`}>
            {n.title}
          </LinkPill>
        ))}
      </div>
    );

  const note = selected ? (NOTE_BY_ID.get(selected) ?? null) : null;

  const list = (
    <>
      <div className="p-3 space-y-2 border-b border-surface/60">
        <SearchBox ref={searchRef} value={query} onChange={setQuery} onMove={move} placeholder="genre, tag, release, any text…   ( / )" />
        {filter("topic", TOPICS, topic, setTopic)}
        {filter("app", APPS, app, setApp)}
        {filter("change", CHANGES, change, setChange)}
      </div>
      <div className="px-3 py-1.5 text-[11px] text-muted border-b border-surface/60">
        {rows.length} of {NOTES.length} changes, newest first
      </div>
      <div ref={listRef} className="flex-1 overflow-y-auto">
        {rows.map((n) => (
          <button
            key={n.id}
            data-id={n.id}
            onClick={() => onSelect(n.id)}
            className={cn(
              "w-full px-3 py-1.5 text-left border-b border-surface/30",
              n.id === selected ? "bg-accent/15 hover:bg-accent/20" : "hover:bg-surface/60",
            )}
          >
            <div className="flex items-center gap-2 text-sm">
              <span className="font-mono text-xs text-muted shrink-0">{n.date}</span>
              <span className="flex-1 min-w-0 truncate">{n.title}</span>
            </div>
            <div className="text-[11px] text-muted truncate">
              {n.topic} · {n.change}
              {n.release && ` · ${n.release}`}
            </div>
          </button>
        ))}
        {rows.length === 0 && <div className="p-6 text-sm text-muted text-center">nothing matches</div>}
      </div>
    </>
  );

  const detail = note ? (
    <div ref={docRef} className="flex-1 overflow-y-auto">
      <div className="px-5 pt-4 pb-3 border-b border-surface/60 space-y-2">
        <h2 className="text-lg font-bold text-accent">{note.title}</h2>
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
          <span className="font-mono">{note.date}</span>
          <Badge>{note.topic}</Badge>
          {note.version && <Badge>{note.version}</Badge>}
          <Badge title={HINTS[note.change]}>{note.change}</Badge>
          {note.release && <span>first in {note.release}</span>}
          {note.sha && (
            <span className="font-mono" title="Start of the contract file's SHA-256 after this change">
              sha {note.sha}
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-[10px] uppercase tracking-wider text-muted mr-1">apps</span>
          {note.apps.map((a) => (
            <Badge key={a}>{a}</Badge>
          ))}
          {note.kinds.length > 0 && <span className="text-[10px] uppercase tracking-wider text-muted mx-1">kinds</span>}
          {note.kinds.map((k) => (
            <LinkPill key={k} onClick={() => onKind(k)} title={data.kindByKey.get(k)?.description}>
              {k}
            </LinkPill>
          ))}
        </div>
        {links("grew out of", note.after.flatMap((id) => NOTE_BY_ID.get(id) ?? []))}
        {links("led to", ledTo(note.id))}
      </div>
      <div className="px-5 py-5 max-w-3xl">
        <NipDoc
          text={note.body}
          hasNip={(id) => data.nipById.has(id)}
          onNip={onNip}
          onAnchor={(a) => scrollToAnchor(docRef.current, a)}
        />
        {note.sources.length > 0 && (
          <div className="mt-8 pt-3 border-t border-surface flex flex-wrap items-center gap-1">
            <span className="text-[10px] uppercase tracking-wider text-muted mr-1">from</span>
            {note.sources.map((s) => (
              <LinkPill key={s} tone="muted" onClick={() => void openUrl(sourceUrl(s))} title={sourceUrl(s)}>
                {s}
              </LinkPill>
            ))}
          </div>
        )}
      </div>
    </div>
  ) : (
    <Empty>Pick a change to see what it was and why.</Empty>
  );

  if (tree)
    return (
      <Split
        list={list}
        showDetail
        detail={
          <div className={cn("flex flex-col min-h-0", full ? "fixed inset-0 z-50 bg-bg" : "flex-1")}>
            <TreeView
              selected={selected}
              onSelect={onSelect}
              matches={matches}
              topic={topic}
              onTopic={setTopic}
              full={full}
              onFull={setFull}
            />
            {note && <Resizable onClose={() => onSelect(null)}>{detail}</Resizable>}
          </div>
        }
      />
    );
  return <Split list={list} detail={detail} showDetail={note !== null} onCloseDetail={() => onSelect(null)} />;
}
