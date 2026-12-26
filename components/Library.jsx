"use client";
import { useEffect, useState } from "react";
import PromptCard, { MoreDropsCard } from "./PromptCard";
import QuickView from "./QuickView";
import { SearchIcon } from "./Icons";
import { useFavorites } from "@/lib/favorites";

const viewFromUrl = () => new URLSearchParams(location.search).get("view");

/** Prompt library: search, filters, cards, and the quick pop-up. */
export default function Library({ items }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(null);
  const [liked] = useFavorites("liked");
  const [saved] = useFavorites("saved");
  const categories = [...new Set(items.map(p => p.category))];

  // The open prompt is kept in the address (?view=slug), so the phone's Back button closes the pop-up
  useEffect(() => {
    const sync = () => setOpen(viewFromUrl());
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const show = slug => {
    history.pushState({ qv: true }, "", `?view=${slug}`);
    setOpen(slug);
  };
  const close = () => {
    if (history.state?.qv) history.back();
    else history.replaceState(null, "", location.pathname);
    setOpen(null);
  };

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = items.filter(p => {
    if (filter === "saved" && !saved.includes(p.slug)) return false;
    if (filter === "liked" && !liked.includes(p.slug)) return false;
    if (filter.startsWith("cat:") && p.category !== filter.slice(4)) return false;
    const hay = [p.title, p.summary, p.category, ...(p.tools || []), ...p.keywords].join(" ").toLowerCase();
    return words.every(w => hay.includes(w));
  });

  const chips = [
    ["all", "All"],
    ...(categories.length > 1 ? categories.map(c => [`cat:${c}`, c]) : []),
    ["saved", `Saved${saved.length ? ` ${saved.length}` : ""}`],
    ["liked", `Liked${liked.length ? ` ${liked.length}` : ""}`],
  ];
  const active = items.find(p => p.slug === open);

  return (
    <>
      <div className="lib-bar">
        <div className="filters" role="group" aria-label="Filter prompts">
          {chips.map(([id, label]) => (
            <button key={id} type="button" className={`chip${filter === id ? " is-active" : ""}`} aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
          ))}
        </div>
        <label className="lib-search">
          <SearchIcon />
          <input type="search" value={query} placeholder="Search prompts" aria-label="Search prompts" onChange={e => setQuery(e.target.value)} />
        </label>
      </div>

      <div className="grid" id="promptGrid">
        {shown.map((p, i) => <PromptCard key={p.slug} prompt={p} index={i} onOpen={show} />)}
        {filter === "all" && !words.length && <MoreDropsCard />}
      </div>
      {!shown.length && (
        <p className="lib-empty" role="status">
          {words.length ? `No prompts match “${query.trim()}”.` : filter === "saved" ? "Nothing saved yet. Open a prompt and tap Save." : "No likes yet. Open a prompt and tap Like."}
        </p>
      )}

      {active && <QuickView key={active.slug} item={active} onClose={close} />}
    </>
  );
}
