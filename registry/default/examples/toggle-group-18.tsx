'use client';

import { Fragment, useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupSeparator,
} from '@/registry/default/ui/toggle-group';

const sites = [
  { name: 'Dublin', racks: 8, full: 72 },
  { name: 'Leeds', racks: 10, full: 58 },
  { name: 'Bristol', racks: 6, full: 45 },
  { name: 'Cork', racks: 4, full: 81 },
];

type Site = (typeof sites)[number];

const countOf = (count: number, name: string) => `${count} ${name}${count === 1 ? '' : 's'}`;

const SiteRow = ({ name, racks, full }: Site) => (
  <li className="flex flex-1 items-center gap-4 border-t px-4 text-sm first:border-t-0">
    <span className="w-12 shrink-0 font-medium">{name}</span>
    <span className="w-14 shrink-0 text-muted-foreground tabular-nums @max-sm:hidden">
      {countOf(racks, 'rack')}
    </span>
    <Meter aria-label={`Space used in ${name}`} className="w-auto min-w-0 flex-1" value={full}>
      <MeterTrack className="h-1.5 rounded-full">
        <MeterIndicator className="rounded-full" />
      </MeterTrack>
    </Meter>
    <span className="w-15 shrink-0 text-end tabular-nums">{full}% full</span>
  </li>
);

export function ToggleGroup18() {
  const [picked, setPicked] = useState(['Dublin', 'Bristol']);
  const shown = sites.filter(({ name }) => picked.includes(name));
  const racks = shown.reduce((sum, site) => sum + site.racks, 0);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-11 flex-row items-center justify-between gap-2 px-4 py-0">
        <FrameTitle>Space report</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {countOf(shown.length, 'site')}, {countOf(racks, 'rack')}
        </p>
      </FrameHeader>
      <ToggleGroup
        aria-label="Sites in the report"
        className="mb-1 w-full"
        multiple
        onValueChange={setPicked}
        value={picked}
        variant="outline"
      >
        {sites.map(({ name }, place) => (
          <Fragment key={name}>
            {place > 0 && <ToggleGroupSeparator />}
            <ToggleGroupItem className="flex-1" value={name}>
              {name}
            </ToggleGroupItem>
          </Fragment>
        ))}
      </ToggleGroup>
      {/* The rows share one height, so the frame stays the same with one site and with four. */}
      <FramePanel className="h-36 overflow-hidden p-0">
        {shown.length > 0 ? (
          <ul className="flex h-full flex-col">
            {shown.map((site) => (
              <SiteRow key={site.name} {...site} />
            ))}
          </ul>
        ) : (
          <p className="grid h-full place-items-center px-4 text-center text-muted-foreground text-sm">
            Pick a site to see how full it is
          </p>
        )}
      </FramePanel>
    </Frame>
  );
}
