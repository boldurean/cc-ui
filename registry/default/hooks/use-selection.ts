'use client';

import { useState } from 'react';

type Id = string | number;

export const withOne = <T extends Id>(picked: readonly T[], id: T, isOn: boolean) =>
  isOn ? [...new Set([...picked, id])] : picked.filter((other) => other !== id);

export const upTo = <T extends Id>(ids: readonly T[], from: T | null, to: T) => {
  const start = from === null ? -1 : ids.indexOf(from);
  const end = ids.indexOf(to);
  if (start < 0 || end < 0) return [to];
  return ids.slice(Math.min(start, end), Math.max(start, end) + 1);
};

export const withMany = <T extends Id>(picked: readonly T[], some: readonly T[], isOn: boolean) =>
  isOn ? [...new Set([...picked, ...some])] : picked.filter((id) => !some.includes(id));

type CheckDetails = { event?: Event };

const hasShift = ({ event }: CheckDetails) =>
  event !== undefined && 'shiftKey' in event && event.shiftKey === true;

export type SelectionCheckbox = {
  checked: boolean;
  onCheckedChange: (isOn: boolean, details?: CheckDetails) => void;
};

export type UseSelectionOptions<T extends Id> = {
  value?: readonly T[];
  defaultValue?: readonly T[];
  onValueChange?: (picked: T[]) => void;
};

export const useSelection = <T extends Id>(
  ids: readonly T[],
  { value, defaultValue = [], onValueChange }: UseSelectionOptions<T> = {}
) => {
  const [own, setOwn] = useState<readonly T[]>(defaultValue);
  const [last, setLast] = useState<T | null>(null);
  const all = value ?? own;
  const picked = ids.filter((id) => all.includes(id));
  const isAll = ids.length > 0 && picked.length === ids.length;
  const isPicked = (id: T) => all.includes(id);

  const change = (next: T[]) => {
    setOwn(next);
    onValueChange?.(next);
  };
  const toggle = (id: T, isOn = !isPicked(id)) => {
    setLast(id);
    change(withOne(all, id, isOn));
  };
  const toggleUpTo = (id: T, isOn = !isPicked(id)) => {
    setLast(id);
    change(withMany(all, upTo(ids, last, id), isOn));
  };
  const toggleAll = (isOn = !isAll) => change(withMany(all, ids, isOn));

  return {
    allCheckbox: {
      checked: isAll,
      indeterminate: picked.length > 0 && !isAll,
      onCheckedChange: (isOn: boolean) => toggleAll(isOn),
    },
    checkbox: (id: T): SelectionCheckbox => ({
      checked: isPicked(id),
      onCheckedChange: (isOn, details = {}) =>
        hasShift(details) ? toggleUpTo(id, isOn) : toggle(id, isOn),
    }),
    clear: () => change([]),
    isAll,
    isPicked,
    picked,
    toggle,
    toggleAll,
    toggleUpTo,
  };
};
