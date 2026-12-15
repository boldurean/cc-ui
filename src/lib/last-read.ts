import { useSyncExternalStore } from 'react';
import changes from '@/lib/changes.json';

// What this reader has seen of the Changelog. It stays in their browser, so nothing is sent to us.
// `seen` decides the count in the sidebar, which opening the page clears. `before` is what they had seen when this visit started,
// so the page can still show what is new after `seen` has caught up.
export type LastRead = {
  seen: readonly string[];
  before: readonly string[];
  at: number;
  beforeAt: number;
};

const sameVisitMs = 60 * 60 * 1000;

export const missingFrom = (known: readonly string[], ids: readonly string[]) =>
  ids.filter((id) => !known.includes(id));

/** Someone here for the first time has missed nothing: news starts with the next release. */
export const firstVisit = (ids: readonly string[], now: number): LastRead => ({
  seen: ids,
  before: ids,
  at: now,
  beforeAt: now,
});

/** Opening the Changelog. Coming back within the hour is the same visit, so the marks stay, unless
 *  something came out since. */
export const visit = (last: LastRead, ids: readonly string[], now: number): LastRead => {
  const unread = missingFrom(last.seen, ids);
  if (unread.length === 0 && now - last.at < sameVisitMs) return { ...last, at: now };
  return { seen: [...last.seen, ...unread], before: last.seen, at: now, beforeAt: last.at };
};

const isIds = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((id) => typeof id === 'string');

const parsed = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

// The barrier: anything can sit in browser storage, so only our own shape gets through.
export const toLastRead = (text: string | null): LastRead | null => {
  const value = parsed(text ?? 'null') as Partial<LastRead> | null;
  const { seen, before, at, beforeAt } = value ?? {};
  if (!isIds(seen) || !isIds(before) || !Number.isFinite(at) || !Number.isFinite(beforeAt))
    return null;
  return { seen, before, at: Number(at), beforeAt: Number(beforeAt) };
};

const key = 'cc-ui-changelog';

// A browser may forbid storage. Then nothing is ever marked as new, and nothing breaks.
const readText = () => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const save = (last: LastRead) => {
  try {
    localStorage.setItem(key, JSON.stringify(last));
  } catch {
    return;
  }
  // The browser tells the other tabs. This tab hears it from us.
  window.dispatchEvent(new StorageEvent('storage', { key }));
};

const subscribe = (listener: () => void) => {
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
};

/** Null on the server and until the browser has been asked. */
export const useLastRead = () => toLastRead(useSyncExternalStore(subscribe, readText, () => null));

export const startReading = () => {
  if (toLastRead(readText()) === null) save(firstVisit(changes.all, Date.now()));
};

export const readChangelog = () => {
  const now = Date.now();
  save(visit(toLastRead(readText()) ?? firstVisit(changes.all, now), changes.all, now));
};

/** Only what is worth a notice. A small fix waits on the page until the reader comes by. */
export const unreadCount = (last: LastRead | null) =>
  last ? missingFrom(last.seen, changes.notify).length : 0;

export const newIds = (last: LastRead | null) =>
  last ? missingFrom(last.before, changes.all) : [];
