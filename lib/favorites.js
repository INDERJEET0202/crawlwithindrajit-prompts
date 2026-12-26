"use client";
/* Likes and saved prompts. Kept in this browser only (localStorage): no account, nothing sent anywhere. */
import { useSyncExternalStore } from "react";

const KEYS = { liked: "cwi:liked", saved: "cwi:saved" };
const EMPTY = [];
const cache = { liked: { raw: null, list: EMPTY }, saved: { raw: null, list: EMPTY } };
const memory = {}; // used when storage is blocked (private windows)
const listeners = new Set();

function read(kind) {
  let raw = memory[kind] ?? null;
  try { raw = localStorage.getItem(KEYS[kind]) ?? raw; } catch {}
  const c = cache[kind];
  if (raw !== c.raw) {
    let list = EMPTY;
    try { const v = JSON.parse(raw || "[]"); if (Array.isArray(v)) list = v; } catch {}
    cache[kind] = { raw, list };
  }
  return cache[kind].list;
}

function subscribe(fn) {
  listeners.add(fn);
  window.addEventListener("storage", fn); // stay in sync with other open tabs
  return () => { listeners.delete(fn); window.removeEventListener("storage", fn); };
}

/** useFavorites("saved") → [list of slugs, toggle(slug)] */
export function useFavorites(kind) {
  const list = useSyncExternalStore(subscribe, () => read(kind), () => EMPTY);
  const toggle = slug => {
    const now = read(kind);
    const next = JSON.stringify(now.includes(slug) ? now.filter(s => s !== slug) : [slug, ...now]);
    memory[kind] = next;
    try { localStorage.setItem(KEYS[kind], next); } catch {}
    listeners.forEach(fn => fn());
  };
  return [list, toggle];
}
