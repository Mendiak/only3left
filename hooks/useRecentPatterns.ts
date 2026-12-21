"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "only3left-recent";
const CHANGE_EVENT = "only3left-recent-change";
const EMPTY: RecentPattern[] = [];

export type RecentPattern = { slug: string; title: string; category: string };

let cachedRaw: string | null = null;
let cachedList: RecentPattern[] = EMPTY;

function readSnapshot(): RecentPattern[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch { /* ignore */ }

  if (raw === cachedRaw) return cachedList;

  cachedRaw = raw;
  try {
    cachedList = raw ? (JSON.parse(raw) as RecentPattern[]) : EMPTY;
  } catch {
    cachedList = EMPTY;
  }
  return cachedList;
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getServerSnapshot(): RecentPattern[] {
  return EMPTY;
}

export function useRecentPatterns(): RecentPattern[] {
  return useSyncExternalStore(subscribe, readSnapshot, getServerSnapshot);
}

export function addRecentPattern(pattern: RecentPattern) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list: RecentPattern[] = raw ? JSON.parse(raw) : [];
    const filtered = list.filter((p) => p.slug !== pattern.slug);
    const updated = [pattern, ...filtered].slice(0, 5);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch { /* ignore */ }
}
