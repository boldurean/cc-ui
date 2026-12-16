'use client';

import { StarIcon } from 'lucide-react';
import { useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Toggle } from '@/registry/default/ui/toggle';

const racks = [
  { name: 'Rack A4', note: 'Hall 1, 6 units free' },
  { name: 'Rack B4', note: 'Hall 1, 14 units free' },
  { name: 'Rack C2', note: 'Hall 2, full' },
  { name: 'Rack C4', note: 'Hall 2, 9 units free' },
];

type RowProps = {
  rack: (typeof racks)[number];
  starred: boolean;
  onStar: (starred: boolean) => void;
};

const RackRow = ({ rack: { name, note }, starred, onStar }: RowProps) => (
  <li className="flex items-center justify-between gap-3 border-t py-2.5 ps-4 pe-2.5 first:border-t-0">
    <div>
      <p className="font-medium text-sm leading-5">{name}</p>
      <p className="text-muted-foreground text-xs leading-4">{note}</p>
    </div>
    <Toggle aria-label={`Starred: ${name}`} onPressedChange={onStar} pressed={starred}>
      <StarIcon aria-hidden="true" className={starred ? 'fill-current' : 'text-muted-foreground'} />
    </Toggle>
  </li>
);

export function Toggle9() {
  const [starred, setStarred] = useState(['Rack B4']);
  const isStarred = ({ name }: { name: string }) => starred.includes(name);
  const sorted = [...racks.filter(isStarred), ...racks.filter((rack) => !isStarred(rack))];

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Racks in Dublin</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {starred.length === 0 ? 'No stars yet' : `${starred.length} starred`}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {sorted.map((rack) => (
            <RackRow
              key={rack.name}
              onStar={(add) =>
                setStarred(
                  add ? [...starred, rack.name] : starred.filter((name) => name !== rack.name)
                )
              }
              rack={rack}
              starred={isStarred(rack)}
            />
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
