'use client';

import { useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Switch } from '@/registry/default/ui/switch';

const states = {
  late: { note: 'The gate stays open two hours longer', arrival: 'Comes at 18:40' },
  usual: { note: 'The gate closes at 18:00', arrival: 'Comes on Monday' },
};

const Sky = () => (
  <>
    <path d="M70 40a13 13 0 1 1-14-16a10 10 0 0 0 14 16Z" />
    <path
      className="opacity-50"
      d="M108 30v4M106 32h4M150 18v4M148 20h4M32 66v4M30 68h4"
      strokeLinecap="round"
    />
  </>
);

const Warehouse = ({ open }: { open: boolean }) => (
  <>
    <path d="M220 116V34h146v82M214 28.5h158v6H214Z" />
    <path className="fill-muted" d="M240 116V58h68v58M326 62h24v18h-24Z" />
    <path d="M338 62v18M268 50h12" />
    <path d={open ? 'M240 58h68v12h-68ZM240 64h68' : 'M240 58h68v58h-68Z'} />
    {open ? null : <path d="M240 68h68m-68 10h68m-68 10h68m-68 10h68m-68 10h68" />}
  </>
);

const Wheel = ({ x }: { x: number }) => (
  <>
    <circle cx={x} cy="107" r="8.5" />
    <circle className="fill-muted" cx={x} cy="107" r="3" />
  </>
);

const Truck = ({ here }: { here: boolean }) => (
  <g
    className={`stroke-[1.5] stroke-muted-foreground transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${here ? '' : '-translate-x-6 opacity-0'}`}
  >
    <path d="M158 62h104v44H158ZM158 106h-38V90l10-16h22v32" />
    <path className="fill-muted" d="M128 90l7-11h11v11Z" />
    {[136, 222, 243].map((x) => (
      <Wheel key={x} x={x} />
    ))}
  </g>
);

// One hour is 28 wide. The truck comes at 18:40.
const OpenHours = ({ late }: { late: boolean }) => (
  <g className="fill-none stroke-[6]" strokeLinecap="round">
    <path className="stroke-foreground/16" d="M27 146h280" />
    <path className={late ? 'stroke-primary' : 'stroke-foreground/6'} d="M317 146h54" />
    {late ? (
      <circle className="fill-background stroke-2 stroke-primary" cx="334" cy="146" r="6" />
    ) : null}
  </g>
);

const Evening = ({ late }: { late: boolean }) => (
  <svg
    aria-hidden="true"
    className="block w-full fill-background stroke-muted-foreground/72"
    strokeLinejoin="round"
    viewBox="0 0 398 156"
  >
    <Sky />
    <path d="M24 116.5h350" />
    <Warehouse open={late} />
    <Truck here={late} />
    <OpenHours late={late} />
  </svg>
);

const Hours = ({ late }: { late: boolean }) => (
  <p
    aria-hidden="true"
    className="relative h-4 text-muted-foreground text-xs leading-4 tabular-nums"
  >
    <span className="absolute left-[6%]">8:00</span>
    <span
      className={`absolute left-[78.5%] -translate-x-1/2 ${late ? '@max-sm:hidden' : 'font-medium text-foreground'}`}
    >
      18:00
    </span>
    <span className={`absolute right-[6%] font-medium text-primary ${late ? '' : 'invisible'}`}>
      20:00
    </span>
  </p>
);

export function Switch18() {
  const [late, setLate] = useState(true);
  const { note, arrival } = states[late ? 'late' : 'usual'];

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 px-4 py-0">
        <FrameTitle>Dock gate, Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">
          <span className="@max-xs:hidden">Friday, </span>18 December
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <div className="m-1 rounded-lg bg-muted pb-3">
          <Evening late={late} />
          <Hours late={late} />
        </div>
        <Field className="flex-row items-center gap-3 px-4 py-3.5">
          <div className="grid min-w-0 flex-1 gap-1">
            <FieldLabel>Hartmann may come after 18:00</FieldLabel>
            <FieldDescription aria-live="polite" className="@max-xs:min-h-8">
              {note}
            </FieldDescription>
          </div>
          <Switch checked={late} onCheckedChange={setLate} />
        </Field>
        <div className="flex items-center justify-between gap-3 border-t px-4 py-3.5">
          <div>
            <p className="font-medium text-sm leading-5">240 patch cables</p>
            <p className="text-muted-foreground text-xs leading-4">PO-48213</p>
          </div>
          <p aria-live="polite" className="text-end text-muted-foreground text-sm">
            {arrival}
          </p>
        </div>
      </FramePanel>
    </Frame>
  );
}
