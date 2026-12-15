'use client';

import { ConstructionIcon, TruckIcon, WarehouseIcon } from 'lucide-react';
import { useState } from 'react';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';

const layers = {
  sites: {
    name: 'Sites',
    Icon: WarehouseIcon,
    look: 'size-7 rounded-md border bg-background shadow-xs/5',
  },
  vans: {
    name: 'Vans',
    Icon: TruckIcon,
    look: 'size-6 rounded-full bg-primary text-primary-foreground',
  },
  roadworks: {
    name: 'Roadworks',
    Icon: ConstructionIcon,
    look: 'size-6 rounded-full border bg-background text-warning-foreground shadow-xs/5',
  },
};

type PinProps = {
  layer: keyof typeof layers;
  name: string;
  left: number;
  top: number;
  label?: string;
};

// Places on the drawing, in percent from the left and from the top.
const pins: PinProps[] = [
  { layer: 'sites', name: 'Leeds', left: 70.5, top: 22, label: 'start-full ms-1.5' },
  { layer: 'sites', name: 'Bristol', left: 46, top: 70, label: 'start-full -top-1.5 ms-1.5' },
  { layer: 'sites', name: 'Dublin', left: 18.5, top: 65, label: 'top-full mt-1' },
  { layer: 'vans', name: 'Omar’s van, from Bristol to Leeds', left: 59, top: 47 },
  { layer: 'roadworks', name: 'Roadworks north of Dublin', left: 15, top: 42 },
  { layer: 'roadworks', name: 'Roadworks east of Bristol', left: 72, top: 75.5 },
];

const Roads = () => (
  <svg aria-hidden="true" className="size-full" fill="none" viewBox="0 0 326 200">
    <g className="fill-foreground/6">
      <rect height="28" rx="5" width="44" x="88" y="56" />
      <rect height="32" rx="5" width="36" x="262" y="88" />
      <rect height="18" rx="5" width="48" x="214" y="172" />
    </g>
    <g className="stroke-background">
      <path
        d="M-10 40C60 50 90 20 130 -10M230 44C270 64 300 64 340 52M150 140C200 162 260 140 340 162M150 140C152 165 158 180 160 210M60 130C56 100 40 70 44 38"
        strokeWidth="5"
      />
      <path
        d="M250 -10C242 20 235 30 230 44C215 90 170 100 150 140C120 150 90 140 60 130C30 122 10 130 -10 120"
        strokeWidth="10"
      />
    </g>
  </svg>
);

const Pin = ({ layer, name, left, top, label = 'sr-only' }: PinProps) => {
  const { Icon, look } = layers[layer];

  return (
    <li
      className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center ${look}`}
      style={{ left: `${left}%`, top: `${top}%` }}
    >
      <Icon aria-hidden="true" className="size-3.5" />
      <span className={`absolute font-medium text-xs ${label}`}>{name}</span>
    </li>
  );
};

export function ToggleGroup13() {
  const [shown, setShown] = useState(['sites', 'vans']);

  return (
    <Card className="w-full max-w-82">
      <CardPanel className="relative aspect-[326/200] flex-none overflow-hidden rounded-t-(--card-corner) bg-muted p-0">
        <Roads />
        <ul aria-label="On the map">
          {pins
            .filter(({ layer }) => shown.includes(layer))
            .map((pin) => (
              <Pin key={pin.name} {...pin} />
            ))}
        </ul>
      </CardPanel>
      <ToggleGroup
        aria-label="Show on the map"
        className="w-full gap-1 border-t p-2.5"
        multiple
        onValueChange={setShown}
        value={shown}
      >
        {Object.entries(layers).map(([id, { name }]) => (
          <ToggleGroupItem className="flex-1 text-muted-foreground" key={id} value={id}>
            {name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </Card>
  );
}
