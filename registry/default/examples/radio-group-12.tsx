import type { ReactNode } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

// Where the devices sit in each drawn rack. The gaps are empty places.
const racks = [
  { x: 14, units: [14, 21, 28, 35, 42] },
  { x: 31, units: [14, 28, 35, 42] },
  { x: 48, units: [14, 21, 28, 42] },
];

const bars = [
  { x: 25, width: 3 },
  { x: 30, width: 1.5 },
  { x: 34, width: 4 },
  { x: 40.5, width: 1.5 },
  { x: 44, width: 2.5 },
  { x: 49, width: 2 },
];

const outline = 'fill-background stroke-muted-foreground/56';

type RacksProps = { counted: (x: number, y: number) => boolean };

const Racks = ({ counted }: RacksProps) =>
  racks.map(({ x, units }) => (
    <g key={x}>
      <rect
        className={units.every((y) => counted(x, y)) ? 'fill-background stroke-current' : outline}
        height="38"
        rx="3"
        strokeWidth="1.25"
        width="14"
        x={x}
        y="11"
      />
      {units.map((y) => (
        <rect
          className={counted(x, y) ? 'fill-current' : 'fill-foreground/16'}
          height="4"
          key={y}
          rx="1"
          width="8"
          x={x + 3}
          y={y}
        />
      ))}
    </g>
  ));

const Barcode = () => (
  <>
    <rect className={outline} height="32" rx="4" strokeWidth="1.25" width="40" x="18" y="14" />
    {bars.map(({ x, width }) => (
      <rect className="fill-foreground/16" height="18" key={x} width={width} x={x} y="21" />
    ))}
    <rect className="fill-current" height="2" rx="1" width="54" x="11" y="29" />
  </>
);

const oneDevice = ['14-21', '31-35', '48-14'];

type WayProps = { id: string; name: string; note: string; drawing: ReactNode };

const ways: WayProps[] = [
  {
    id: 'rack',
    name: 'Rack by rack',
    note: 'Count all you see, then go to the next one',
    drawing: <Racks counted={(x) => x === 14} />,
  },
  {
    id: 'device',
    name: 'Device by device',
    note: 'Pick one device and find it in every rack',
    drawing: <Racks counted={(x, y) => oneDevice.includes(`${x}-${y}`)} />,
  },
  {
    id: 'label',
    name: 'Scan each label',
    note: 'Hold the phone over it and we add up',
    drawing: <Barcode />,
  },
];

const WayRow = ({ id, name, note, drawing }: WayProps) => (
  <Label className="group gap-3.5 border-t p-4 first:border-t-0">
    <svg
      aria-hidden="true"
      className="w-19 shrink-0 rounded-lg bg-muted text-muted-foreground group-has-data-checked:text-primary @max-xs:w-14"
      viewBox="0 0 76 60"
    >
      {drawing}
    </svg>
    <span className="flex-1">
      <span className="block text-sm leading-5">{name}</span>
      <span className="block font-normal text-muted-foreground text-xs leading-4">{note}</span>
    </span>
    <Radio value={id} />
  </Label>
);

export function RadioGroup12() {
  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle id="count-way">Count Hall 1</FrameTitle>
        <p className="text-muted-foreground text-sm">Due 15:00</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <RadioGroup aria-labelledby="count-way" className="gap-0" defaultValue="rack">
          {ways.map((way) => (
            <WayRow key={way.id} {...way} />
          ))}
        </RadioGroup>
      </FramePanel>
    </Frame>
  );
}
