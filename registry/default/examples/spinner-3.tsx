'use client';

import { CheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { useLoaderVisible } from '@/registry/default/ui/loader';
import {
  Menu,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@/registry/default/ui/menu';
import { Spinner } from '@/registry/default/ui/spinner';

type State = 'still' | 'saving' | 'saved';
type Part = { name: string; pieces: number; state: State };

const parts: Part[] = [
  { name: 'Patch cable, 3 m', pieces: 120, state: 'saved' },
  { name: 'Fiber cable, 3 m', pieces: 60, state: 'saving' },
  { name: 'SSD, 960 GB', pieces: 24, state: 'still' },
];
const amounts = [12, 24, 60, 120, 240];
const answerTime = 1800;

const marks = {
  still: null,
  saving: (
    <Spinner
      aria-label="Saving"
      className="flex-row gap-1.5 **:data-[slot=loader-label]:text-muted-foreground **:data-[slot=loader-label]:text-xs @max-sm:**:data-[slot=loader-label]:sr-only"
      showLabel
    />
  ),
  saved: (
    <span className="flex items-center gap-1.5 text-muted-foreground text-xs">
      <CheckIcon aria-hidden="true" className="size-3.5 text-success" />
      <span className="@max-sm:sr-only">Saved</span>
    </span>
  ),
};

// A fast answer goes straight to Saved, so the dots never blink.
const markOf = (state: State, showDots: boolean) => {
  if (showDots) return marks.saving;
  return state === 'saving' ? null : marks[state];
};

type AmountProps = { name: string; value: number; quiet: boolean; onChange: (to: number) => void };

const Amount = ({ name, value, quiet, onChange }: AmountProps) => (
  <Menu>
    <MenuTrigger
      render={
        <Button
          aria-label={`${name}, order again below ${value} pieces`}
          className={`-me-3 w-24 justify-end font-normal text-sm tabular-nums ${quiet ? 'text-muted-foreground' : ''}`}
          variant="ghost"
        />
      }
    >
      {value} pieces
    </MenuTrigger>
    <MenuPopup align="end">
      <MenuRadioGroup onValueChange={onChange} value={value}>
        {amounts.map((amount) => (
          <MenuRadioItem closeOnClick key={amount} value={amount}>
            {amount} pieces
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </MenuPopup>
  </Menu>
);

// Every row saves on its own, so two can be on their way at once.
const PartRow = ({ name, pieces, state }: Part) => {
  const [row, setRow] = useState({ pieces, state });
  const showDots = useLoaderVisible(row.state === 'saving');

  useEffect(() => {
    if (row.state !== 'saving') return undefined;
    const answer = window.setTimeout(() => setRow({ ...row, state: 'saved' }), answerTime);
    return () => window.clearTimeout(answer);
  }, [row]);

  return (
    <li className="flex items-center gap-2 border-t px-4 py-1.5 first:border-t-0">
      <span className="min-w-0 flex-1 font-medium text-sm">{name}</span>
      <span aria-live="polite" className="w-18 shrink-0 @max-sm:w-4">
        {markOf(row.state, showDots)}
      </span>
      <Amount
        name={name}
        onChange={(to) => setRow({ pieces: to, state: 'saving' })}
        quiet={row.state === 'saving'}
        value={row.pieces}
      />
    </li>
  );
};

export function Spinner3() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Order again below</FrameTitle>
        <p className="text-muted-foreground text-sm">Dublin</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {parts.map((part) => (
            <PartRow key={part.name} {...part} />
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
