'use client';

import { cn } from 'cn';
import { MoveHorizontalIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
} from '@/registry/default/ui/number-field';

const dailySize = 128;
const fewestDays = 1;
const mostDays = 45;

const diskDays = Array.from({ length: mostDays }, (_, index) => index + 1);

const inGigabytes = (days: number) => (days * dailySize).toLocaleString('en');

// Today is 15 December 2026.
const firstDayOf = (days: number) => {
  const day = new Date(Date.UTC(2026, 11, 15 - days));
  return {
    day: day.getUTCDate(),
    month: day.toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' }),
  };
};

// The place is as wide as the longest number, so the words after it stay still while people drag.
const Digits = ({ className, children }: { className: string; children: ReactNode }) => (
  <span className={cn('inline-block text-end tabular-nums', className)}>{children}</span>
);

const DaysLabel = () => (
  <div className="relative flex h-6 items-center">
    <NumberFieldScrubArea
      className="peer -ms-1.5 h-6 items-center rounded-sm ps-1.5 pe-8 hover:bg-muted data-scrubbing:bg-muted"
      label="Days to keep"
    />
    <MoveHorizontalIcon
      aria-hidden="true"
      className="pointer-events-none absolute end-2 size-4 text-muted-foreground peer-data-scrubbing:opacity-0"
    />
  </div>
);

type DaysFieldProps = { days: number | null; onChange: (days: number | null) => void };

const DaysField = ({ days, onChange }: DaysFieldProps) => {
  const { day, month } = firstDayOf(days ?? fewestDays);

  return (
    <NumberField
      className="w-42 shrink-0 gap-1.5 @max-lg:w-full"
      locale="en"
      max={mostDays}
      min={fewestDays}
      onValueChange={onChange}
      onValueCommitted={(next) => onChange(next ?? fewestDays)}
      value={days}
    >
      <DaysLabel />
      <NumberFieldGroup>
        <NumberFieldDecrement aria-label="Decrease days to keep" />
        <NumberFieldInput className="px-0" />
        <NumberFieldIncrement aria-label="Increase days to keep" />
      </NumberFieldGroup>
      <p aria-live="polite" className="text-muted-foreground text-xs leading-4">
        Back to <Digits className="w-[2ch]">{day}</Digits> {month}
      </p>
    </NumberField>
  );
};

const DiskSpace = ({ days }: { days: number }) => (
  <div className="flex min-w-0 flex-1 flex-col gap-2 @max-lg:flex-none">
    <div className="flex h-6 items-center justify-between gap-3 whitespace-nowrap text-sm">
      <p aria-live="polite" className="font-medium">
        <Digits className="w-[4.5ch]">{inGigabytes(days)}</Digits> GB used
      </p>
      <p className="text-muted-foreground">
        {inGigabytes(mostDays)} GB<span className="@max-xs:hidden"> in all</span>
      </p>
    </div>
    <div aria-hidden="true" className="flex h-12 gap-1 @max-md:gap-0.5">
      {diskDays.map((day) => (
        <span
          className={cn('flex-1 rounded-full', day <= days ? 'bg-primary' : 'bg-foreground/10')}
          key={day}
        />
      ))}
    </div>
  </div>
);

const RoomLeft = ({ days }: { days: number }) =>
  days === 0 ? (
    'The disks are full'
  ) : (
    <>
      <Digits className="w-[2ch]">{days}</Digits> more {days === 1 ? 'day fits' : 'days fit'} on the
      disks
    </>
  );

export function NumberField18() {
  const [saved, setSaved] = useState(14);
  const [days, setDays] = useState<number | null>(30);
  const kept = days ?? fewestDays;

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Backups, Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">{dailySize} GB a day</p>
      </FrameHeader>
      <FramePanel className="flex items-start gap-8 p-4 @max-lg:flex-col @max-lg:items-stretch @max-lg:gap-5">
        <DaysField days={days} onChange={setDays} />
        <DiskSpace days={kept} />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-x-4 gap-y-2 ps-4 pe-1 pt-2 pb-1 @max-sm:flex-col @max-sm:items-stretch @max-sm:ps-1">
        <p aria-live="polite" className="text-muted-foreground text-sm @max-sm:px-3">
          <RoomLeft days={mostDays - kept} />
        </p>
        <div className="flex gap-2 @max-sm:*:flex-1">
          <Button onClick={() => setDays(saved)} variant="ghost">
            Cancel
          </Button>
          <Button disabled={kept === saved} onClick={() => setSaved(kept)}>
            Save
          </Button>
        </div>
      </FrameFooter>
    </Frame>
  );
}
