'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type UIEvent } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Kbd } from '@/registry/default/ui/kbd';
import { ScrollArea } from '@/registry/default/ui/scroll-area';

const parts = [
  { id: 'CN-018', name: 'Cage nuts, 100', price: 9 },
  { id: 'SW-048', name: 'Core switch, 48 ports', price: 4200 },
  { id: 'DK-040', name: 'Docking station', price: 95 },
  { id: 'FC-210', name: 'Fiber cable, 3 m', price: 6 },
  { id: 'FW-100', name: 'Firewall', price: 1850 },
  { id: 'GP-440', name: 'GPU server, 4U', price: 38000 },
  { id: 'LT-140', name: 'Laptop, 14 inch', price: 1140 },
  { id: 'PC-204', name: 'Patch cable, 3 m', price: 4 },
  { id: 'PW-112', name: 'Power cable set', price: 12.5 },
  { id: 'RA-420', name: 'Rack, 42U', price: 1250 },
  { id: 'SR-110', name: 'Rack server, 1U', price: 3420 },
  { id: 'SR-220', name: 'Rack server, 2U', price: 5800 },
  { id: 'RK-300', name: 'Rail kit, 1U', price: 12.5 },
  { id: 'SH-100', name: 'Shelf, 1U', price: 20 },
  { id: 'SD-018', name: 'SSD, 960 GB', price: 50 },
];

const letters = [...new Set(parts.map(({ name }) => name.charAt(0)))];
const groups = letters.map((letter) => ({
  letter,
  parts: parts.filter(({ name }) => name.startsWith(letter)),
}));

const euros = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// The last letters are too short to reach the top, so the end of the list counts as the last one.
const letterAt = ({ scrollTop, scrollHeight, clientHeight }: HTMLElement, list: HTMLElement) => {
  if (scrollTop + clientHeight >= scrollHeight - 1) return letters.at(-1);
  return [...list.querySelectorAll<HTMLElement>('[data-letter]')].findLast(
    ({ offsetTop }) => offsetTop <= scrollTop + 1
  )?.dataset.letter;
};

const showLetter = (
  list: HTMLElement | null,
  letter: string,
  behavior: ScrollBehavior = 'auto'
) => {
  const group = list?.querySelector<HTMLElement>(`[data-letter="${letter}"]`);
  const viewport = list?.closest('[data-slot=scroll-area-viewport]');
  viewport?.scrollTo({ top: group?.offsetTop, behavior });
};

type GroupProps = (typeof groups)[number] & { current: boolean };

const Group = ({ letter, parts: found, current }: GroupProps) => (
  <li data-letter={letter}>
    <p
      className={`sticky top-0 z-10 flex h-7 items-center bg-[color-mix(in_srgb,var(--background),var(--foreground)_4%)] px-4 font-semibold text-xs ${current ? 'text-primary' : 'text-muted-foreground'}`}
    >
      {letter}
    </p>
    <ul aria-label={`Parts with ${letter}`}>
      {found.map(({ id, name, price }) => (
        <li
          className="flex min-h-11 items-center gap-x-3 border-t px-4 py-1.5 text-sm first:border-t-0 @max-xs:flex-wrap"
          key={id}
        >
          <span className="min-w-0 flex-1 font-medium @max-xs:basis-full">{name}</span>
          <span className="w-14 text-muted-foreground text-xs @max-sm:hidden">{id}</span>
          <span className="w-19 text-right tabular-nums @max-xs:text-left @max-xs:text-muted-foreground">
            {euros(price)}
          </span>
        </li>
      ))}
    </ul>
  </li>
);

type LettersProps = { current: string; onPick: (letter: string) => void };

const Letters = ({ current, onPick }: LettersProps) => (
  <ul
    aria-label="Jump to a letter"
    className="flex flex-col justify-between border-s px-2 py-1.5 max-sm:px-1.5"
  >
    {letters.map((letter) => (
      <li key={letter}>
        <Button
          aria-current={letter === current ? 'true' : undefined}
          className="aria-current:bg-accent pointer-coarse:after:min-h-auto"
          onClick={() => onPick(letter)}
          size="icon-sm"
          variant="ghost"
        >
          {letter}
        </Button>
      </li>
    ))}
  </ul>
);

export function ScrollArea14() {
  const list = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState('P');

  const jumpByKey = ({ key, metaKey, ctrlKey, altKey }: KeyboardEvent) => {
    const letter = key.toUpperCase();
    if (metaKey || ctrlKey || altKey || !letters.includes(letter)) return;
    showLetter(list.current, letter);
  };

  const follow = ({ target }: UIEvent) => {
    if (!(target instanceof HTMLElement) || list.current === null) return;
    setCurrent(letterAt(target, list.current) ?? current);
  };

  // Opens at P, without a ride through the list.
  useEffect(() => {
    showLetter(list.current, 'P', 'instant');
  }, []);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Parts</FrameTitle>
        <p className="text-muted-foreground text-sm">{parts.length} parts</p>
      </FrameHeader>
      <FramePanel className="flex h-72 p-0" onKeyDown={jumpByKey}>
        {/* The letter on top stays sharp, only the lower edge fades. */}
        <ScrollArea
          className="min-w-0 flex-1 rounded-s-[calc(var(--radius-xl)-1px)] **:data-[slot=scroll-area-viewport]:mask-t-from-100% motion-safe:**:data-[slot=scroll-area-viewport]:scroll-smooth"
          onScrollCapture={follow}
          scrollFade
        >
          <ul aria-label="Parts from A to Z" className="relative" ref={list}>
            {groups.map((group) => (
              <Group key={group.letter} {...group} current={group.letter === current} />
            ))}
          </ul>
        </ScrollArea>
        <Letters current={current} onPick={(letter) => showLetter(list.current, letter)} />
      </FramePanel>
      <FrameFooter className="flex h-11 items-center justify-between gap-4 px-4 py-0">
        <p className="text-muted-foreground text-sm">Press a letter to jump</p>
        <Kbd className="pointer-coarse:hidden">{current}</Kbd>
      </FrameFooter>
    </Frame>
  );
}
