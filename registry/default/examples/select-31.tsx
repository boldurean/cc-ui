'use client';

import { useState } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const rackUnits = 42;

const sumOf = (sizes: number[]) => sizes.reduce((sum, size) => sum + size, 0);

// What stands in the rack, from the top down. The free units lie between the two stacks.
const rack = (id: string, above: number[], below: number[]) => ({
  id,
  above,
  below,
  free: rackUnits - sumOf(above) - sumOf(below),
});

type Rack = ReturnType<typeof rack>;

const sites = {
  Cork: [
    rack('C1', [1, 1, 2, 2, 4, 4], [2, 2, 2, 4, 4, 4, 4]),
    rack('C2', [1, 1, 2, 2, 2, 4], [2, 2, 2, 4, 4, 4]),
    rack('C3', [1, 1, 2, 4, 4, 4], [2, 2, 4, 4, 4, 4, 4]),
    rack('C4', [1, 1, 2, 2, 4, 4, 4, 4], [4, 4, 4, 4, 4]),
    rack('C5', [1, 1, 2, 2], [4, 4, 4, 4]),
  ],
  Dublin: [
    rack('D1', [1, 1, 2, 4], [2, 4, 4, 4]),
    rack('D2', [1, 1, 2, 2, 2], [2, 2, 4, 4, 4, 4, 4]),
    rack('D3', [1, 1, 4, 4, 4, 4, 4], [4, 4, 4, 4, 4]),
  ],
  Leeds: [
    rack('L1', [1, 1, 2, 2, 4, 4], [4, 4, 4, 4, 4, 4]),
    rack('L2', [1, 1, 2, 2, 2], [2, 4, 4, 4]),
  ],
};

type Site = keyof typeof sites;

const siteNames = Object.keys(sites);

const roomIn = (free: number) => (free === 0 ? 'Full' : `${free} units free`);

// Each device with the unit it starts on, counted from the top.
const placed = (sizes: number[], first: number) =>
  sizes.map((size, step) => ({ size, start: first + sumOf(sizes.slice(0, step)) }));

const devicesIn = ({ above, below, free }: Rack) => [
  ...placed(above, 1),
  ...placed(below, 1 + sumOf(above) + free),
];

const Cabinet = ({ picked }: { picked?: Rack }) => (
  <div
    aria-hidden="true"
    className={`grid grid-rows-[repeat(42,5px)] gap-y-px rounded-md border border-input bg-background p-1.5 ${picked ? '' : 'border-dashed'}`}
  >
    {picked &&
      devicesIn(picked).map(({ size, start }) => (
        <span
          className="rounded-[2px] bg-foreground/10"
          key={start}
          style={{ gridRow: `${start} / span ${size}` }}
        />
      ))}
    {picked && (
      <span
        className="rounded-[2px] bg-primary"
        style={{ gridRow: sumOf(picked.above) + picked.free }}
      />
    )}
  </div>
);

type SiteFieldProps = { site: Site; onPick: (site: Site) => void };

const SiteField = ({ site, onPick }: SiteFieldProps) => (
  <Field>
    <FieldLabel>Site</FieldLabel>
    <Select onValueChange={(next) => onPick((next ?? site) as Site)} value={site}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup alignItemWithTrigger={false}>
        {siteNames.map((name) => (
          <SelectItem key={name} value={name}>
            {name}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type RackFieldProps = { racks: Rack[]; rackId: string | null; onPick: (id: string | null) => void };

const RackField = ({ racks, rackId, onPick }: RackFieldProps) => (
  <Field>
    <FieldLabel>Rack</FieldLabel>
    <Select onValueChange={onPick} value={rackId}>
      <SelectTrigger>
        <SelectValue placeholder="Pick a rack" />
      </SelectTrigger>
      <SelectPopup alignItemWithTrigger={false}>
        {racks.map(({ id, free }) => (
          <SelectItem disabled={free === 0} key={id} label={id} value={id}>
            <span className="flex items-center justify-between gap-4">
              {id}
              <span className="text-muted-foreground text-xs tabular-nums">{roomIn(free)}</span>
            </span>
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

export function Select31() {
  const [site, setSite] = useState<Site>('Cork');
  const [rackId, setRackId] = useState<string | null>('C2');
  const racks = sites[site];
  const picked = racks.find(({ id }) => id === rackId);

  // Another site has other racks, so the old pick goes.
  const pickSite = (next: Site) => {
    setSite(next);
    setRackId(null);
  };

  return (
    <div className="@container w-full max-w-md">
      <div className="flex gap-10 @max-sm:gap-6 @max-2xs:flex-col">
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <SiteField onPick={pickSite} site={site} />
          <RackField onPick={setRackId} rackId={rackId} racks={racks} />
        </div>
        <div className="flex w-31 shrink-0 flex-col gap-2.5 @max-sm:w-25 @max-2xs:w-full">
          <div className="@max-2xs:hidden">
            <Cabinet picked={picked} />
          </div>
          <p
            aria-live="polite"
            className="min-h-8 text-center text-muted-foreground text-xs leading-4 @max-2xs:text-start"
          >
            {picked ? `Rack ${picked.id} with SRV-0413` : 'SRV-0413 has no rack yet'}
          </p>
        </div>
      </div>
    </div>
  );
}
