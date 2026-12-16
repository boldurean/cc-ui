'use client';

import { useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

// One number per rack: how many of its 10 places are taken.
const rowOf = (row: string, taken: readonly number[]) => ({
  row,
  racks: taken.map((places, position) => ({ name: `${row}${position + 1}`, taken: places })),
});

const sites = {
  dublin: {
    name: 'Dublin',
    rows: [rowOf('A', [10, 9, 10, 8, 9, 10, 7, 9]), rowOf('B', [8, 9, 7, 6, 5, 0])],
    power: '4.5 kW',
    temperature: '22.5 °C',
  },
  leeds: {
    name: 'Leeds',
    rows: [rowOf('A', [8, 7, 9, 6, 8, 5]), rowOf('B', [6, 0, 0, 0])],
    power: '2.1 kW',
    temperature: '20.8 °C',
  },
  bristol: {
    name: 'Bristol',
    rows: [rowOf('A', [7, 9, 6, 8]), rowOf('B', [5, 4, 0])],
    power: '1.7 kW',
    temperature: '23.4 °C',
  },
  cork: {
    name: 'Cork',
    rows: [rowOf('A', [9, 8, 10, 7, 9, 6, 8, 5]), rowOf('B', [4, 0, 0, 0, 0, 0])],
    power: '2.8 kW',
    temperature: '21.5 °C',
  },
};

type Site = keyof typeof sites;

const places = Array.from({ length: 10 }, (_, place) => place + 1);

const SiteLinks = ({ site, onChange }: { site: Site; onChange: (site: Site) => void }) => (
  <SegmentedControl aria-label="Site" className="@max-md:w-full" render={<nav />} size="sm">
    {(Object.keys(sites) as Site[]).map((id) => (
      <SegmentedControlItem
        className="@max-md:flex-1 @max-xs:px-1 @max-xs:text-sm"
        key={id}
        render={({ children, ...props }) => (
          <a
            {...props}
            aria-current={id === site ? 'page' : undefined}
            href={`#${id}`}
            onClick={() => onChange(id)}
          >
            {children}
          </a>
        )}
      >
        {sites[id].name}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

const Rack = ({ name, taken }: { name: string; taken: number }) => (
  <li className="w-8.5 min-w-0 @max-md:w-auto">
    <div
      aria-hidden="true"
      className={`flex h-29.5 flex-col-reverse gap-1 rounded-[.1875rem] border p-1 @max-md:h-19 @max-md:gap-0.5 @max-md:p-0.5 ${taken > 0 ? 'border-muted-foreground/48 bg-background' : 'border-input border-dashed'}`}
    >
      {places.map((place) => (
        <span
          className={`flex-1 rounded-[1px] ${place <= taken ? 'bg-primary/24 dark:bg-primary/40' : ''}`}
          key={place}
        />
      ))}
    </div>
    <p
      className={`mt-1 text-center text-[.6875rem] leading-4 ${taken > 0 ? 'text-foreground' : 'text-muted-foreground'}`}
    >
      {name}
      <span className="sr-only">{taken > 0 ? `, ${taken} of 10 places taken` : ', empty'}</span>
    </p>
  </li>
);

const Fact = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-1 flex-col-reverse gap-0.5 @max-md:flex-row @max-md:items-baseline @max-md:justify-between @max-md:gap-2">
    <dt className="text-muted-foreground text-sm @max-md:first-letter:uppercase">{label}</dt>
    <dd className="whitespace-nowrap font-semibold text-xl tabular-nums @max-md:text-base">
      {value}
    </dd>
  </div>
);

export function SegmentedControl6() {
  const [site, setSite] = useState<Site>('cork');
  const { name, rows, power, temperature } = sites[site];
  const racks = rows.flatMap((row) => row.racks);
  const used = racks.filter(({ taken }) => taken > 0).length;

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 py-0 ps-4 pe-2 @max-md:h-auto @max-md:flex-col @max-md:items-start @max-md:px-3 @max-md:py-2.5">
        <FrameTitle className="@max-md:ps-1">Server rooms</FrameTitle>
        <SiteLinks onChange={setSite} site={site} />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-1">
        <div className="flex justify-center gap-6 rounded-lg bg-muted/72 px-4 pt-5.5 pb-2.5 @max-md:flex-col @max-md:gap-3 @max-md:px-3 @max-md:pt-3">
          {rows.map(({ row, racks: rowRacks }) => (
            <ul
              aria-label={`${name}, row ${row}`}
              className="relative flex min-w-0 gap-1.5 before:absolute before:-inset-x-4 before:top-29.5 before:h-px before:bg-input @max-md:grid @max-md:grid-cols-8 @max-md:gap-1 @max-md:before:inset-x-0 @max-md:before:top-19"
              key={row}
            >
              {rowRacks.map((rack) => (
                <Rack {...rack} key={rack.name} />
              ))}
            </ul>
          ))}
        </div>
        <dl
          aria-live="polite"
          className="flex gap-4 px-3 pt-6 pb-5 @max-md:flex-col @max-md:gap-1.5 @max-md:py-3"
        >
          <Fact label="racks in use" value={`${used} of ${racks.length}`} />
          <Fact label="power right now" value={power} />
          <Fact label="safe from 18 to 27 °C" value={temperature} />
        </dl>
      </FramePanel>
    </Frame>
  );
}
