'use client';

import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from '@/registry/default/ui/menu';

const shelves = { Dublin: 'B4', Cork: 'A2', Leeds: 'C1', Bristol: 'D3' };

type Site = keyof typeof shelves;

const sites: Site[] = ['Dublin', 'Cork', 'Leeds', 'Bristol'];

const BoxDrawing = () => (
  <svg aria-hidden="true" className="h-30 w-48 max-w-full" fill="none" viewBox="0 0 192 120">
    <path
      className="fill-background stroke-foreground/20"
      d="M22.5 28.5L38.5 8.5H153.5L169.5 28.5"
    />
    <path className="stroke-foreground/20" d="M86.5 28.5L89.5 8.5M105.5 28.5L102.5 8.5" />
    <rect
      className="fill-background stroke-foreground/20"
      height="84"
      rx="3"
      width="147"
      x="22.5"
      y="28.5"
    />
    <path className="stroke-foreground/20" d="M86.5 28.5V48.5H105.5V28.5" />
    <rect
      className="fill-background stroke-foreground/20"
      height="30"
      rx="4"
      width="60"
      x="98.5"
      y="70.5"
    />
    <path
      className="stroke-foreground/64"
      d="M106 78V93M110 78V93M119 78V93M128 78V93M132 78V93M141 78V93M151 78V93"
    />
    <path
      className="stroke-foreground/64"
      d="M114.5 78V93M123.5 78V93M136.5 78V93M146 78V93"
      strokeWidth="2"
    />
  </svg>
);

type MoveProps = { site: Site; onMove: (site: Site) => void };

const MoveTo = ({ site, onMove }: MoveProps) => (
  <MenuSub>
    <MenuSubTrigger>Move to</MenuSubTrigger>
    <MenuSubPopup className="w-38">
      {sites.map((name) => (
        <MenuItem disabled={name === site} key={name} onClick={() => onMove(name)}>
          {name}
          {name === site && <span className="ms-auto text-xs">Here now</span>}
        </MenuItem>
      ))}
    </MenuSubPopup>
  </MenuSub>
);

const BoxMenu = ({ site, onMove, onWeigh }: MoveProps & { onWeigh: () => void }) => (
  <Menu>
    <MenuTrigger
      render={<Button className="px-2 font-semibold text-base sm:text-base" variant="ghost" />}
    >
      Box 1042
      <ChevronDownIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="start" className="w-38">
      <MenuItem>Open</MenuItem>
      <MenuItem>Print label</MenuItem>
      <MoveTo onMove={onMove} site={site} />
      <MenuItem onClick={onWeigh}>Weigh again</MenuItem>
      <MenuSeparator />
      <MenuItem>Unpack</MenuItem>
    </MenuPopup>
  </Menu>
);

const Fact = ({ name, value }: { name: string; value: string }) => (
  <div className="flex justify-between gap-4 border-t py-2 first:border-t-0">
    <dt className="text-muted-foreground">{name}</dt>
    <dd className="text-right font-medium">{value}</dd>
  </div>
);

export function Menu19() {
  const [site, setSite] = useState<Site>('Dublin');
  const [moved, setMoved] = useState(false);
  const [weighed, setWeighed] = useState(false);

  const move = (next: Site) => {
    setSite(next);
    setMoved(true);
  };

  return (
    <div className="w-full max-w-82 rounded-2xl border bg-background shadow-xs/5">
      <div className="flex h-14 items-center justify-between gap-2 ps-2 pe-4">
        <BoxMenu onMove={move} onWeigh={() => setWeighed(true)} site={site} />
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {site}, shelf {shelves[site]}
        </p>
      </div>
      <div className="mx-2 flex justify-center rounded-xl bg-muted px-4 py-5">
        <BoxDrawing />
      </div>
      <dl className="px-4 py-2 text-sm">
        <Fact name="Fiber cable, 3 m" value="24 pieces" />
        <Fact name="Weight" value={weighed ? '12 kg, weighed today' : '12 kg'} />
        <Fact name="Last moved" value={moved ? 'Today' : '9 December'} />
      </dl>
    </div>
  );
}
