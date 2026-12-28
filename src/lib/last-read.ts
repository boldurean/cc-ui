import { useSyncExternalStore } from 'react';
import changes from '@/lib/changes.json';

export type LastRead = {
  seen: readonly string[];
  before: readonly string[];
  at: number;
  beforeAt: number;
};

const sameVisitMs = 60 * 60 * 1000;

export const missingFrom = (known: readonly string[], ids: readonly string[]) =>
  ids.filter((id) => !known.includes(id));

export const firstVisit = (ids: readonly string[], now: number): LastRead => ({
  seen: ids,
  before: ids,
  at: now,
  beforeAt: now,
});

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

export const toLastRead = (text: string | null): LastRead | null => {
  const value = parsed(text ?? 'null') as Partial<LastRead> | null;
  const { seen, before, at, beforeAt } = value ?? {};
  if (!isIds(seen) || !isIds(before) || !Number.isFinite(at) || !Number.isFinite(beforeAt))
    return null;
  return { seen, before, at: Number(at), beforeAt: Number(beforeAt) };
};

const key = 'cc-ui-changelog';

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
  window.dispatchEvent(new StorageEvent('storage', { key }));
};

const subscribe = (listener: () => void) => {
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
};

export const useLastRead = () => toLastRead(useSyncExternalStore(subscribe, readText, () => null));

export const startReading = () => {
  if (toLastRead(readText()) === null) save(firstVisit(changes.all, Date.now()));
};

export const readChangelog = () => {
  const now = Date.now();
  save(visit(toLastRead(readText()) ?? firstVisit(changes.all, now), changes.all, now));
};

export const unreadCount = (last: LastRead | null) =>
  last ? missingFrom(last.seen, changes.notify).length : 0;

export const newIds = (last: LastRead | null) =>
  last ? missingFrom(last.before, changes.all) : [];
