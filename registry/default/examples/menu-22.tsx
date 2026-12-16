'use client';

import { BellOffIcon, BellRingIcon, ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/default/ui/menu';
import { Meter } from '@/registry/default/ui/meter';

// It is 10:40, so each row says when the sound comes back.
const pauses = [
  { name: 'For 30 minutes', time: '11:10', until: '11:10' },
  { name: 'For 2 hours', time: '12:40', until: '12:40' },
  { name: 'Until the visit ends', time: '14:00', until: '14:00' },
  { name: 'Until tomorrow', time: '8:00', until: 'tomorrow, 8:00' },
];

// The scale runs from 15 to 31 °C, so one degree is a sixteenth of its width.
const HeatScale = () => (
  <Meter
    aria-label="Temperature"
    className="gap-1.5"
    getAriaValueText={() => '29 °C, safe is 18 to 27 °C'}
    max={31}
    min={15}
    value={29}
  >
    <div aria-hidden="true" className="relative flex h-2 gap-0.5">
      <span className="w-3/16 rounded-full bg-input" />
      <span className="w-9/16 rounded-full bg-success/32" />
      <span className="flex-1 rounded-full bg-input" />
      <span className="absolute -top-1 left-14/16 h-4 w-1.5 -translate-x-1/2 rounded-full bg-destructive ring-2 ring-background" />
    </div>
    <div aria-hidden="true" className="flex text-muted-foreground text-xs tabular-nums">
      <span className="w-3/16" />
      <span className="flex w-9/16 justify-between">
        <span>18</span>
        <span>Safe</span>
        <span>27</span>
      </span>
    </div>
  </Meter>
);

const QuietMenu = ({ onQuiet }: { onQuiet: (until: string) => void }) => (
  <Menu>
    <MenuTrigger render={<Button variant="outline" />}>
      Quiet
      <ChevronDownIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="start" className="w-58">
      {pauses.map(({ name, time, until }) => (
        <MenuItem key={name} onClick={() => onQuiet(until)}>
          {name}
          <span className="ms-auto text-muted-foreground text-xs tabular-nums">{time}</span>
        </MenuItem>
      ))}
      <MenuSeparator />
      <MenuItem>Change the limit…</MenuItem>
    </MenuPopup>
  </Menu>
);

const AlarmState = ({ until }: { until: string | null }) => {
  const Icon = until === null ? BellRingIcon : BellOffIcon;

  return (
    <p aria-live="polite" className="flex items-center gap-2 text-muted-foreground text-sm">
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      {until === null ? 'The alarm sounds' : `Quiet until ${until}`}
    </p>
  );
};

export function Menu22() {
  const [until, setUntil] = useState<string | null>(null);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 px-4 py-0">
        <FrameTitle>Server room, Cork</FrameTitle>
        <Badge variant="error">Too warm</Badge>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <div className="flex flex-col gap-3.5 p-4">
          <p className="flex flex-wrap items-baseline gap-x-2.5 text-muted-foreground text-sm">
            <span className="whitespace-nowrap font-semibold text-3xl text-foreground tracking-tight">
              29 °C
            </span>
            2 °C over the limit since 10:12
          </p>
          <HeatScale />
        </div>
        <div className="flex h-13 items-center gap-2 border-t px-4 @max-2xs:gap-1 @max-2xs:px-2">
          <QuietMenu onQuiet={setUntil} />
          <Button variant="ghost">Call the site</Button>
        </div>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <AlarmState until={until} />
      </FrameFooter>
    </Frame>
  );
}
