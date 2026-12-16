'use client';

import { EllipsisIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/default/ui/menu';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/registry/default/ui/toolbar';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

type Device = { top: number; height: number };

const device = (top: number, height: number): Device => ({ top, height });
const middle = ({ top, height }: Device) => top + (height + 1) / 2;

const fills = {
  mixed: [
    device(66, 15),
    device(86, 15),
    device(110, 31),
    device(150, 7),
    device(162, 7),
    device(190, 31),
  ],
  servers: [
    device(70, 7),
    device(82, 7),
    device(94, 7),
    device(118, 31),
    device(170, 15),
    device(194, 15),
  ],
  disks: [device(66, 31), device(102, 31), device(150, 15)],
  spread: [device(74, 15), device(94, 15), device(130, 7), device(142, 7), device(180, 31)],
};

type Rack = { name: string; devices: Device[] };
type Hall = { name: string; racks: Rack[] };

const row = (letter: string, order: (keyof typeof fills)[]): Rack[] =>
  order.map((fill, index) => ({ name: `${letter}${index + 1}`, devices: fills[fill] }));

const firstHall: Hall = {
  name: 'Hall 1',
  racks: row('A', ['mixed', 'servers', 'disks', 'spread']),
};

const halls: Hall[] = [
  firstHall,
  { name: 'Hall 2', racks: row('E', ['disks', 'spread', 'servers', 'mixed']) },
  { name: 'Hall 3', racks: row('J', ['servers', 'mixed', 'spread', 'disks']) },
];

// Every rack is 76 wide, and the next one starts 102 further.
const placeRack = (index: number) => `translate(${index * 102} 0)`;

const PowerLines = ({ racks }: { racks: Rack[] }) => (
  <>
    <path d="M2 12h378" strokeWidth="4" />
    {racks.map(({ name, devices }, index) => (
      <g key={name} transform={placeRack(index)}>
        <rect className="fill-primary stroke-none" height="171" rx="2" width="5" x="64" y="50" />
        <path d={`M66.5 12v38${devices.map((one) => `M60 ${middle(one)}h4`).join('')}`} />
      </g>
    ))}
  </>
);

const lowest = (devices: Device[]) => Math.max(...devices.map(middle));

const NetworkLines = ({ racks }: { racks: Rack[] }) => (
  <>
    <path d="M34 50V18a6 6 0 0 1 6-6h294a6 6 0 0 1 6 6v32M136 12v38M238 12v38" />
    {racks.map(({ name, devices }, index) => (
      <g key={name} transform={placeRack(index)}>
        <rect className="fill-primary stroke-none" height="9" rx="2" width="50" x="9" y="50" />
        <path
          d={`${devices.map((one) => `M60 ${middle(one)}h7`).join('')}M67 ${lowest(devices)}V54.5h-7`}
        />
      </g>
    ))}
  </>
);

// The cooling units stand in the gaps between the racks and blow to both sides.
const coolerPlaces = [89, 191, 293];
const airHeights = [80, 138, 196];

const CoolingLines = () => (
  <>
    <path d="M1 9h380M1 15h380" />
    {coolerPlaces.map((center) => (
      <g key={center} transform={`translate(${center} 0)`}>
        <path d="M-3 15v25M3 9v31" />
        <rect className="fill-primary/12" height="196" rx="4" width="14" x="-7" y="40.5" />
        {airHeights.map((height) => (
          <path d={`M-10 ${height}h-9m3-3-3 3 3 3M10 ${height}h9m-3-3 3 3-3 3`} key={height} />
        ))}
      </g>
    ))}
  </>
);

const layers = {
  power: { name: 'Power', Lines: PowerLines },
  network: { name: 'Network', Lines: NetworkLines },
  cooling: { name: 'Cooling', Lines: CoolingLines },
};

type Layer = keyof typeof layers;
const layerNames = ['power', 'network', 'cooling'] as const;

const RackBox = ({ devices }: { devices: Device[] }) => (
  <>
    <rect
      className="fill-background stroke-foreground/18"
      height="196"
      rx="8"
      width="75"
      x=".5"
      y="40.5"
    />
    {[device(50, 9), ...devices].map(({ top, height }) => (
      <rect
        className="fill-foreground/10"
        height={height}
        key={top}
        rx="2"
        width="50"
        x="9"
        y={top}
      />
    ))}
  </>
);

type PlanProps = { hall: Hall; layer?: Layer };

const describe = ({ hall: { name, racks }, layer }: PlanProps) =>
  `${name}, racks ${racks.at(0)?.name} to ${racks.at(-1)?.name}${layer ? `, ${layer}` : ''}`;

const Plan = ({ hall, layer }: PlanProps) => {
  const Lines = layer ? layers[layer].Lines : undefined;
  return (
    <div className="flex flex-col gap-2 pb-2">
      <svg aria-label={describe({ hall, layer })} role="img" viewBox="0 0 382 238">
        {hall.racks.map(({ name, devices }, index) => (
          <g key={name} transform={placeRack(index)}>
            <RackBox devices={devices} />
          </g>
        ))}
        {Lines && (
          <g
            className="fill-none stroke-primary"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          >
            <Lines racks={hall.racks} />
          </g>
        )}
      </svg>
      <div
        aria-hidden="true"
        className="flex justify-between text-center font-medium text-muted-foreground text-xs"
      >
        {hall.racks.map(({ name }) => (
          <span className="w-1/5" key={name}>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
};

type ToolsProps = PlanProps & {
  onHall: (name: string) => void;
  onLayer: (layer?: Layer) => void;
};

const LayerTools = ({ layer, onLayer }: ToolsProps) => (
  <ToggleGroup
    aria-label="Layer"
    className="gap-1"
    onValueChange={(next) => onLayer(layerNames.find((name) => next.includes(name)))}
    value={layer ? [layer] : []}
  >
    {layerNames.map((name) => (
      <ToolbarButton
        className={name === 'cooling' ? '@max-[26rem]:hidden' : undefined}
        key={name}
        render={<ToggleGroupItem value={name} />}
      >
        <span
          aria-hidden="true"
          className="size-2 rounded-full bg-foreground/20 in-data-pressed:bg-primary @max-2xs:hidden"
        />
        {layers[name].name}
      </ToolbarButton>
    ))}
  </ToggleGroup>
);

const HallSelect = ({ hall, onHall }: ToolsProps) => (
  <Select onValueChange={(name) => onHall(name ?? hall.name)} value={hall.name}>
    <ToolbarButton
      render={
        <SelectTrigger aria-label="Hall" className="ms-auto w-24 min-w-0 @max-[26rem]:hidden">
          <SelectValue />
        </SelectTrigger>
      }
    />
    <SelectPopup>
      {halls.map(({ name }) => (
        <SelectItem key={name} value={name}>
          {name}
        </SelectItem>
      ))}
    </SelectPopup>
  </Select>
);

const moreButton = <MenuTrigger render={<Button size="icon" variant="ghost" />} />;

// The tools that leave the bar on a narrow card wait here.
const MoreMenu = ({ hall, layer, onHall, onLayer }: ToolsProps) => (
  <Menu>
    <Tooltip>
      <TooltipTrigger
        render={
          <ToolbarButton
            aria-label="More"
            className="ms-auto @min-[26rem]:hidden"
            render={moreButton}
          >
            <EllipsisIcon aria-hidden="true" />
          </ToolbarButton>
        }
      />
      <TooltipPopup sideOffset={8}>More</TooltipPopup>
    </Tooltip>
    <MenuPopup align="end">
      <MenuCheckboxItem
        checked={layer === 'cooling'}
        onCheckedChange={(on) => onLayer(on ? 'cooling' : undefined)}
      >
        Cooling
      </MenuCheckboxItem>
      <MenuSeparator />
      <MenuGroup>
        <MenuGroupLabel>Hall</MenuGroupLabel>
        <MenuRadioGroup onValueChange={onHall} value={hall.name}>
          {halls.map(({ name }) => (
            <MenuRadioItem key={name} value={name}>
              {name}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuGroup>
    </MenuPopup>
  </Menu>
);

export function Toolbar11() {
  const [layer, setLayer] = useState<Layer | undefined>('network');
  const [hallName, setHallName] = useState(firstHall.name);
  const hall = halls.find(({ name }) => name === hallName) ?? firstHall;
  const tools = { hall, layer, onHall: setHallName, onLayer: setLayer };

  return (
    <div className="@container w-full max-w-md rounded-2xl border bg-background shadow-xs/5">
      <div className="flex flex-col gap-4 p-3 @max-sm:p-2">
        <Toolbar aria-label="Plan" className="gap-1 bg-muted/72">
          <LayerTools {...tools} />
          <ToolbarSeparator className="@max-[26rem]:hidden" />
          <HallSelect {...tools} />
          <MoreMenu {...tools} />
        </Toolbar>
        <Plan hall={hall} layer={layer} />
      </div>
    </div>
  );
}
