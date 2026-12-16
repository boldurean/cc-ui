'use client';

import { cn } from 'cn';
import { type ReactNode, useId, useState } from 'react';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const diskSize = 960;
const slots = [1, 2, 3, 4, 5, 6, 7, 8];
const mostSafe = 3;

const brokenDisks = ['One disk', 'Two disks', 'Three disks'];

const inGigabytes = (disks: number) => `${(disks * diskSize).toLocaleString('en')} GB`;

type Pool = { disks: number; safe: number };

const slotLook = (slot: number, { disks, safe }: Pool) => {
  if (slot <= disks - safe) return 'border-primary bg-primary text-primary-foreground';
  if (slot <= disks) return 'border-primary/24 bg-primary/8 text-primary';
  return 'border-foreground/20 border-dashed text-muted-foreground';
};

const Slots = (pool: Pool) => (
  <div aria-hidden="true" className="flex gap-1.5 p-4 @max-xs:gap-1">
    {slots.map((slot) => (
      <span
        className={cn(
          'flex h-18 flex-1 items-end justify-center rounded-md border pb-2 font-medium text-xs',
          slotLook(slot, pool)
        )}
        key={slot}
      >
        {slot}
      </span>
    ))}
  </div>
);

type AmountRowProps = {
  label: string;
  note: ReactNode;
  min: number;
  max: number;
  value: number | null;
  onChange: (value: number | null) => void;
};

const AmountRow = ({ label, note, min, max, value, onChange }: AmountRowProps) => {
  const id = useId();
  const noteId = useId();

  return (
    <div className="flex items-center justify-between gap-4 border-t px-4 py-3">
      <div className="min-w-0">
        <Label className="leading-5 sm:leading-5" htmlFor={id}>
          {label}
        </Label>
        <p aria-live="polite" className="text-muted-foreground text-xs leading-4" id={noteId}>
          {note}
        </p>
      </div>
      <NumberField
        className="w-30 shrink-0 @max-xs:w-28"
        id={id}
        locale="en"
        max={max}
        min={min}
        onValueChange={onChange}
        onValueCommitted={(next) => onChange(next ?? min)}
        value={value}
      >
        <NumberFieldGroup>
          <NumberFieldDecrement aria-label={`Decrease ${label}`} />
          <NumberFieldInput aria-describedby={noteId} className="px-0" />
          <NumberFieldIncrement aria-label={`Increase ${label}`} />
        </NumberFieldGroup>
      </NumberField>
    </div>
  );
};

export function NumberField21() {
  const [disks, setDisks] = useState<number | null>(4);
  const [safe, setSafe] = useState<number | null>(1);
  const pool = { safe: safe ?? 1, disks: disks ?? (safe ?? 1) + 1 };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Storage pool</FrameTitle>
        <p className="text-muted-foreground text-sm">
          Rack B4<span className="@max-xs:hidden">, Dublin</span>
        </p>
      </FrameHeader>
      <FramePanel className="p-0">
        <Slots {...pool} />
        {/* At least one disk holds data, so each limit follows the other field. */}
        <AmountRow
          label="Disks"
          max={slots.length}
          min={pool.safe + 1}
          note={`SSD, ${diskSize} GB, up to ${slots.length}`}
          onChange={setDisks}
          value={disks}
        />
        <AmountRow
          label="Kept for safety"
          max={Math.min(mostSafe, pool.disks - 1)}
          min={1}
          note={
            <>
              {brokenDisks.at(pool.safe - 1)} can break
              <span className="@max-sm:hidden">, and no data is lost</span>
            </>
          }
          onChange={setSafe}
          value={safe}
        />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 px-4 py-3 text-sm tabular-nums">
        <p className="text-muted-foreground">
          {inGigabytes(pool.disks)}
          <span className="@max-xs:hidden"> in all</span>
        </p>
        <p aria-live="polite" className="font-semibold">
          {inGigabytes(pool.disks - pool.safe)} to use
        </p>
      </FrameFooter>
    </Frame>
  );
}
