'use client';

import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible';
import { cn } from 'cn';
import { ChevronRightIcon } from 'lucide-react';
import type React from 'react';
import { createContext, useContext, useId, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Loader } from '@/registry/default/ui/loader';

export type TreeChecked = boolean | 'mixed';

export const checkedOf = (ends: readonly string[], checked: readonly string[]): TreeChecked => {
  const count = ends.filter((end) => checked.includes(end)).length;
  if (count === 0) return false;
  return count === ends.length ? true : 'mixed';
};

export const toggleChecked = (ends: readonly string[], checked: readonly string[]): string[] => {
  const others = checked.filter((one) => !ends.includes(one));
  return checkedOf(ends, checked) === true ? others : [...others, ...ends];
};

export type TreeRow = { level: number; isBranch: boolean; isOpen: boolean; text: string };
export type TreeStep = { to: number } | 'toggle' | undefined;

const parentOf = (rows: readonly TreeRow[], at: number): TreeStep => {
  const level = rows.at(at)?.level ?? 0;
  const to = rows.slice(0, at).findLastIndex((row) => row.level < level);
  return to < 0 ? undefined : { to };
};

const intoOrOpen = (rows: readonly TreeRow[], at: number): TreeStep => {
  const row = rows.at(at);
  if (row?.isBranch !== true) return undefined;
  if (!row.isOpen) return 'toggle';
  return (rows.at(at + 1)?.level ?? 0) > row.level ? { to: at + 1 } : undefined;
};

export const stepFrom = (rows: readonly TreeRow[], at: number, key: string): TreeStep => {
  const row = rows.at(at);
  const steps: Record<string, TreeStep> = {
    ArrowDown: at < rows.length - 1 ? { to: at + 1 } : undefined,
    ArrowLeft: row?.isBranch === true && row.isOpen ? 'toggle' : parentOf(rows, at),
    ArrowRight: intoOrOpen(rows, at),
    ArrowUp: at > 0 ? { to: at - 1 } : undefined,
    End: { to: rows.length - 1 },
    Home: { to: 0 },
  };
  return steps[key];
};

export const findFrom = (rows: readonly TreeRow[], at: number, typed: string): number => {
  const first = typed.length > 1 ? at : at + 1;
  const order = [...rows.keys()].map((index) => (first + index) % rows.length);
  const fits = (index: number) => rows.at(index)?.text.toLowerCase().startsWith(typed) ?? false;
  return order.find(fits) ?? -1;
};

type TreeValue = {
  open: readonly string[];
  value: string;
  canPick: (value: string) => boolean;
  pick: (value: string) => void;
  toggle: (value: string) => void;
};

const TreeContext = createContext<TreeValue>({
  canPick: () => false,
  open: [],
  pick: () => undefined,
  toggle: () => undefined,
  value: '',
});
const LevelContext = createContext(0);

const useOwn = <T,>(outside: T | undefined, first: T, onChange?: (next: T) => void) => {
  const [inside, setInside] = useState(first);
  const change = (next: T) => {
    setInside(next);
    onChange?.(next);
  };
  return [outside ?? inside, change] as const;
};

const itemSelector = '[role=treeitem]';
const controlSelector = 'a, button, input, select, textarea';

const rowsIn = (tree: Element) =>
  [...tree.querySelectorAll<HTMLElement>(itemSelector)].filter(
    (item) => item.closest('[data-slot=tree-group][data-closed]') === null
  );

const factsOf = (item: HTMLElement): TreeRow => ({
  isBranch: item.ariaExpanded !== null,
  isOpen: item.ariaExpanded === 'true',
  level: Number(item.ariaLevel),
  text: item.querySelector('[data-slot=tree-label]')?.textContent?.trim() ?? '',
});

const mirrored: Record<string, string> = { ArrowLeft: 'ArrowRight', ArrowRight: 'ArrowLeft' };

const sameWordWithinMs = 500;

const useTyped = () => {
  const typed = useRef({ letters: '', at: 0 });
  return {
    isTyping: () =>
      Date.now() - typed.current.at < sameWordWithinMs && typed.current.letters !== '',
    add: (letter: string) => {
      const now = Date.now();
      const before = now - typed.current.at < sameWordWithinMs ? typed.current.letters : '';
      typed.current = { at: now, letters: before + letter.toLowerCase() };
      return typed.current.letters;
    },
  };
};

const useKeys = (toggle: (value: string) => void) => {
  const { add, isTyping } = useTyped();

  return (event: React.KeyboardEvent<HTMLElement>) => {
    const items = rowsIn(event.currentTarget);
    const at = items.findIndex((item) => item === event.target);
    const item = items.at(at);
    if (at < 0 || item === undefined || event.metaKey || event.ctrlKey || event.altKey) return;

    const isPress = event.key === 'Enter' || (event.key === ' ' && !isTyping());
    const isLetter = !isPress && event.key.length === 1;
    const isRtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const key = isRtl ? (mirrored[event.key] ?? event.key) : event.key;
    const rows = items.map(factsOf);
    const step = isLetter ? { to: findFrom(rows, at, add(event.key)) } : stepFrom(rows, at, key);
    if (!isPress && !isLetter && step === undefined && !(key in stepKeys)) return;

    event.preventDefault();
    if (isPress) item.querySelector<HTMLElement>('[data-slot=tree-row]')?.click();
    if (step === 'toggle') toggle(item.dataset.value ?? '');
    if (typeof step === 'object' && step.to >= 0) items.at(step.to)?.focus();
  };
};

const stepKeys = { ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1, ArrowUp: 1, End: 1, Home: 1 };

const useOneStop = () => {
  const last = useRef<HTMLElement | null>(null);
  const [isInside, setIsInside] = useState(false);

  return {
    tabIndex: isInside ? -1 : 0,
    onBlur: ({ currentTarget, relatedTarget }: React.FocusEvent<HTMLElement>) =>
      currentTarget.contains(relatedTarget) || setIsInside(false),
    onFocus: ({ currentTarget, target }: React.FocusEvent<HTMLElement>) => {
      setIsInside(true);
      if (target !== currentTarget) {
        last.current = target.closest<HTMLElement>(itemSelector);
        return;
      }
      const items = rowsIn(currentTarget);
      const picked = items.find((item) => item.ariaSelected === 'true');
      const before = items.find((item) => item === last.current);
      (before ?? picked ?? items.at(0))?.focus();
    },
  };
};

export type TreeProps = Omit<
  React.ComponentProps<'ul'>,
  'defaultValue' | 'onBlur' | 'onFocus' | 'onKeyDown' | 'onToggle'
> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  canPick?: (value: string) => boolean;
  open?: readonly string[];
  defaultOpen?: readonly string[];
  onOpenChange?: (open: string[]) => void;
};

const nothingOpen: readonly string[] = [];

export function Tree({
  canPick = () => true,
  className,
  defaultOpen = nothingOpen,
  defaultValue = '',
  onOpenChange,
  onValueChange,
  open: outsideOpen,
  value: outsideValue,
  ...props
}: TreeProps): React.ReactElement {
  const [open, setOpen] = useOwn<readonly string[]>(outsideOpen, defaultOpen, (next) =>
    onOpenChange?.([...next])
  );
  const [value, pick] = useOwn(outsideValue, defaultValue, onValueChange);
  const toggle = (one: string) =>
    setOpen(open.includes(one) ? open.filter((other) => other !== one) : [...open, one]);
  const onKeyDown = useKeys(toggle);
  const oneStop = useOneStop();

  return (
    <TreeContext value={{ canPick, open, pick, toggle, value }}>
      <ul
        className={cn(
          'flex w-full min-w-0 select-none flex-col text-base outline-none [--tree-step:--spacing(4.5)] sm:text-sm sm:[--tree-step:--spacing(5.5)]',
          className
        )}
        data-slot="tree"
        role="tree"
        {...oneStop}
        onKeyDown={onKeyDown}
        {...props}
      />
    </TreeContext>
  );
}

const itemClassName =
  'min-w-0 outline-none focus-visible:*:data-[slot=tree-row]:inset-ring-2 focus-visible:*:data-[slot=tree-row]:inset-ring-ring focus:[&>[data-slot=tree-row]_[data-slot=tree-action]]:visible';

const rowClassName =
  "group/tree-row flex min-h-9 min-w-0 items-center gap-1.5 rounded-lg ps-[calc(--spacing(1.5)+var(--tree-level)*var(--tree-step))] pe-2 sm:min-h-8 pointer-coarse:min-h-10 [&_svg:not([class*='size-'])]:size-4";

const atLevel = (level: number) => ({ '--tree-level': level }) as React.CSSProperties;

const Turn = () => (
  <span
    aria-hidden="true"
    className="flex w-5 shrink-0 items-center justify-center self-stretch text-muted-foreground"
    data-slot="tree-turn"
  >
    <ChevronRightIcon className="size-3.5 transition-transform duration-200 group-data-open/tree-row:rotate-90 motion-reduce:transition-none rtl:-scale-x-100" />
  </span>
);

const Tick = ({ checked }: { checked: TreeChecked }) => (
  <span aria-hidden="true" className="flex shrink-0" inert>
    <Checkbox checked={checked === true} indeterminate={checked === 'mixed'} tabIndex={-1} />
  </span>
);

export type TreeItemProps = Omit<React.ComponentProps<'li'>, 'value' | 'onClick'> & {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  end?: React.ReactNode;
  checked?: TreeChecked;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  children?: React.ReactNode;
};

export function TreeItem({
  checked,
  children,
  className,
  disabled = false,
  end,
  icon,
  label,
  onCheckedChange,
  value,
  ...props
}: TreeItemProps): React.ReactElement {
  const tree = useContext(TreeContext);
  const level = useContext(LevelContext);
  const labelId = useId();
  const isBranch = children !== undefined && children !== null && children !== false;
  const isOpen = isBranch && tree.open.includes(value);
  const isPicked = tree.value === value;
  const canPick = !disabled && checked === undefined && tree.canPick(value);

  const press = () => {
    if (checked !== undefined) return disabled || onCheckedChange?.(checked !== true);
    if (canPick && !isPicked) tree.pick(value);
    const turns = isBranch && (isPicked || !canPick || !isOpen);
    if (turns) tree.toggle(value);
    return undefined;
  };

  const onClick = ({ currentTarget, target }: React.MouseEvent<HTMLElement>) => {
    if (!(target instanceof Element) || target.closest(itemSelector) !== currentTarget) return;
    if (target.closest(controlSelector) !== null) return;
    if (isBranch && target.closest('[data-slot=tree-turn]') !== null) tree.toggle(value);
    else press();
  };

  return (
    <CollapsiblePrimitive.Root
      open={isOpen}
      render={
        // oxlint-disable-next-line jsx-a11y/click-events-have-key-events -- the tree has the keys.
        <li
          aria-checked={checked}
          aria-disabled={disabled || undefined}
          aria-expanded={isBranch ? isOpen : undefined}
          aria-labelledby={labelId}
          aria-level={level + 1}
          aria-selected={canPick ? isPicked : undefined}
          className={cn(itemClassName, className)}
          data-slot="tree-item"
          data-value={value}
          onClick={onClick}
          role="treeitem"
          tabIndex={-1}
          {...props}
        />
      }
    >
      <div
        className={cn(
          rowClassName,
          'cursor-pointer hover:bg-accent data-picked:bg-accent data-picked:font-semibold',
          disabled && 'text-muted-foreground'
        )}
        data-open={isOpen ? '' : undefined}
        data-picked={isPicked ? '' : undefined}
        data-slot="tree-row"
        style={atLevel(level)}
      >
        {isBranch ? <Turn /> : <span className="w-5 shrink-0" />}
        {checked !== undefined && <Tick checked={checked} />}
        {icon !== undefined && (
          <span
            aria-hidden="true"
            className="flex shrink-0 text-muted-foreground"
            data-slot="tree-icon"
          >
            {icon}
          </span>
        )}
        <span
          className="min-w-0 truncate has-[input]:flex-1 has-[input]:overflow-visible"
          data-slot="tree-label"
          id={labelId}
        >
          {label}
        </span>
        {end !== undefined && (
          <span
            className="ms-auto flex shrink-0 items-center gap-1 ps-2 font-normal text-muted-foreground text-xs tabular-nums"
            data-slot="tree-end"
          >
            {end}
          </span>
        )}
      </div>
      {isBranch && (
        <CollapsiblePrimitive.Panel
          className="h-(--collapsible-panel-height) flow-root min-w-0 [clip-path:inset(--spacing(-1))] transition-[height,clip-path] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 data-ending-style:overflow-hidden data-ending-style:[clip-path:inset(0)] data-starting-style:[clip-path:inset(0)] motion-reduce:transition-none"
          data-slot="tree-group"
          render={<ul />}
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
          role="group"
        >
          <LevelContext value={level + 1}>{children}</LevelContext>
        </CollapsiblePrimitive.Panel>
      )}
    </CollapsiblePrimitive.Root>
  );
}

export function TreeNote({
  children,
  className,
  loading = false,
  ...props
}: React.ComponentProps<'li'> & {
  loading?: boolean;
}): React.ReactElement {
  const level = useContext(LevelContext);
  const labelId = useId();

  return (
    <li
      aria-busy={loading || undefined}
      aria-disabled="true"
      aria-labelledby={labelId}
      aria-level={level + 1}
      className={cn(itemClassName, className)}
      data-slot="tree-note"
      role="treeitem"
      tabIndex={-1}
      {...props}
    >
      <div
        className={cn(rowClassName, 'text-muted-foreground')}
        data-slot="tree-row"
        style={atLevel(level)}
      >
        <span className="w-5 shrink-0" />
        {loading && (
          <span aria-hidden="true" className="flex shrink-0">
            <Loader size="compact" />
          </span>
        )}
        <span className="min-w-0 truncate" data-slot="tree-label" id={labelId}>
          {children}
        </span>
      </div>
    </li>
  );
}

export function TreeAction({
  className,
  ...props
}: React.ComponentProps<typeof Button>): React.ReactElement {
  return (
    <Button
      className={cn(
        '-me-1 invisible data-popup-open:visible group-focus-within/tree-row:visible group-hover/tree-row:visible pointer-coarse:visible',
        className
      )}
      data-slot="tree-action"
      size="icon-xs"
      variant="ghost"
      {...props}
    />
  );
}
