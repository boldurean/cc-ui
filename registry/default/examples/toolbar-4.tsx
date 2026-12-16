'use client';

import {
  CableIcon,
  EllipsisIcon,
  HardDriveIcon,
  LaptopIcon,
  LayoutGridIcon,
  ListFilterIcon,
  ListIcon,
  PlugIcon,
  PlusIcon,
  SearchIcon,
  ServerIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@/registry/default/ui/menu';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';
import {
  Toolbar,
  ToolbarButton,
  ToolbarInput,
  ToolbarSeparator,
} from '@/registry/default/ui/toolbar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const equipment = [
  {
    code: 'RK-300',
    name: 'Rail kit, 1U',
    left: 0,
    place: 'Dublin',
    kind: 'Parts',
    Icon: ServerIcon,
  },
  {
    code: 'RK-220',
    name: 'Rail kit, 2U',
    left: 12,
    place: 'Dublin',
    kind: 'Parts',
    Icon: ServerIcon,
  },
  {
    code: 'SD-018',
    name: 'SSD, 960 GB',
    left: 18,
    place: 'Dublin',
    kind: 'Parts',
    Icon: HardDriveIcon,
  },
  {
    code: 'PW-112',
    name: 'Power cable set',
    left: 40,
    place: 'Dublin',
    kind: 'Parts',
    Icon: PlugIcon,
  },
  {
    code: 'FC-210',
    name: 'Fiber cable, 3 m',
    left: 96,
    place: 'Dublin',
    kind: 'Parts',
    Icon: CableIcon,
  },
  {
    code: 'LT-014',
    name: 'Laptop, 14 inch',
    left: 6,
    place: 'Dublin',
    kind: 'Laptops',
    Icon: LaptopIcon,
  },
  {
    code: 'LT-016',
    name: 'Laptop, 16 inch',
    left: 3,
    place: 'Cork',
    kind: 'Laptops',
    Icon: LaptopIcon,
  },
  {
    code: 'PC-030',
    name: 'Patch cable, 3 m',
    left: 24,
    place: 'Cork',
    kind: 'Parts',
    Icon: CableIcon,
  },
];

type Item = (typeof equipment)[number];

const filters = [
  { name: 'Place', options: ['Dublin', 'Cork'] },
  { name: 'Kind', options: ['Parts', 'Laptops'] },
];

const leftText = (left: number) => (left === 0 ? 'None left' : `${left} left`);

// A filter with nothing picked in it lets everything through.
const matches = (item: Item, words: string, picked: string[]) =>
  `${item.name} ${item.code}`.toLowerCase().includes(words.trim().toLowerCase()) &&
  filters.every(({ options }) => {
    const wanted = options.filter((option) => picked.includes(option));
    return wanted.length === 0 || wanted.includes(item.place) || wanted.includes(item.kind);
  });

type FilterProps = { picked: string[]; onChange: (next: string[]) => void };

const FilterItems = ({ picked, onChange }: FilterProps) =>
  filters.map(({ name, options }) => (
    <MenuGroup key={name}>
      <MenuGroupLabel>{name}</MenuGroupLabel>
      {options.map((option) => (
        <MenuCheckboxItem
          checked={picked.includes(option)}
          key={option}
          onCheckedChange={(checked) =>
            onChange(checked ? [...picked, option] : picked.filter((one) => one !== option))
          }
        >
          {option}
        </MenuCheckboxItem>
      ))}
    </MenuGroup>
  ));

const FilterMenu = (props: FilterProps) => (
  <Menu>
    <ToolbarButton
      className="@max-sm:hidden"
      render={<MenuTrigger render={<Button variant="ghost" />} />}
    >
      <ListFilterIcon aria-hidden="true" />
      Filter
      <Badge variant="secondary">
        {props.picked.length}
        <span className="sr-only"> picked</span>
      </Badge>
    </ToolbarButton>
    <MenuPopup align="start">
      <FilterItems {...props} />
    </MenuPopup>
  </Menu>
);

const Rows = ({ items }: { items: Item[] }) => (
  <ul className="overflow-hidden rounded-2xl border bg-background shadow-xs/5">
    {items.map(({ code, name, left }) => (
      <li
        className="flex h-13 items-center gap-4 border-t px-4 text-sm first:border-t-0"
        key={code}
      >
        <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
        <span className="w-24 text-muted-foreground @max-sm:hidden">{code}</span>
        <span className="w-18 text-right tabular-nums">{leftText(left)}</span>
      </li>
    ))}
  </ul>
);

const Tiles = ({ items }: { items: Item[] }) => (
  <ul className="grid grid-cols-3 gap-3 @max-sm:grid-cols-2">
    {items.map(({ code, name, left, Icon }) => (
      <li className="rounded-2xl border bg-background p-1 text-sm shadow-xs/5" key={code}>
        <div className="flex h-16 items-center justify-center rounded-xl bg-muted">
          <Icon aria-hidden="true" className="size-6 text-muted-foreground" />
        </div>
        <div className="px-2 py-2">
          <p className="truncate font-medium leading-5">{name}</p>
          <p className="text-muted-foreground text-xs tabular-nums leading-4">{leftText(left)}</p>
        </div>
      </li>
    ))}
  </ul>
);

const views = {
  rows: { name: 'Rows', Icon: ListIcon, View: Rows },
  tiles: { name: 'Tiles', Icon: LayoutGridIcon, View: Tiles },
};

type ViewName = keyof typeof views;
const viewNames = ['rows', 'tiles'] as const;

type ViewProps = { view: ViewName; onPick: (next: ViewName) => void };

const ViewTools = ({ view, onPick }: ViewProps) => (
  <ToggleGroup
    aria-label="View"
    className="gap-1 @max-sm:hidden"
    onValueChange={(next) => onPick(viewNames.find((name) => name === next.at(0)) ?? view)}
    value={[view]}
  >
    {viewNames.map((name) => {
      const { Icon, name: label } = views[name];
      return (
        <Tooltip key={name}>
          <TooltipTrigger
            render={
              <ToolbarButton aria-label={label} render={<ToggleGroupItem value={name} />}>
                <Icon aria-hidden="true" />
              </ToolbarButton>
            }
          />
          <TooltipPopup sideOffset={8}>{label}</TooltipPopup>
        </Tooltip>
      );
    })}
  </ToggleGroup>
);

// On a narrow card the filters and the views wait here, so the field keeps its room.
const MoreMenu = ({ picked, onChange, view, onPick }: FilterProps & ViewProps) => (
  <Menu>
    <Tooltip>
      <TooltipTrigger
        render={
          <ToolbarButton
            aria-label="More"
            className="@sm:hidden"
            render={<MenuTrigger render={<Button size="icon" variant="ghost" />} />}
          >
            <EllipsisIcon aria-hidden="true" />
          </ToolbarButton>
        }
      />
      <TooltipPopup sideOffset={8}>More</TooltipPopup>
    </Tooltip>
    <MenuPopup align="end">
      <FilterItems onChange={onChange} picked={picked} />
      <MenuGroup>
        <MenuGroupLabel>View</MenuGroupLabel>
        <MenuRadioGroup onValueChange={onPick} value={view}>
          {viewNames.map((name) => (
            <MenuRadioItem key={name} value={name}>
              {views[name].name}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuGroup>
    </MenuPopup>
  </Menu>
);

export function Toolbar4() {
  const [words, setWords] = useState('');
  const [picked, setPicked] = useState(['Dublin', 'Parts']);
  const [view, setView] = useState<ViewName>('rows');
  const { View } = views[view];
  const items = equipment.filter((item) => matches(item, words, picked));

  return (
    <div className="@container flex w-full max-w-md flex-col gap-3">
      <TooltipProvider>
        <Toolbar aria-label="Equipment" className="@max-sm:gap-1">
          <InputGroup className="flex-1">
            <InputGroupAddon>
              <SearchIcon aria-hidden="true" />
            </InputGroupAddon>
            <ToolbarInput
              aria-label="Find equipment"
              onChange={(event) => setWords(event.currentTarget.value)}
              placeholder="Find equipment"
              render={<InputGroupInput type="search" />}
              value={words}
            />
          </InputGroup>
          <FilterMenu onChange={setPicked} picked={picked} />
          <ToolbarSeparator className="@max-sm:hidden" />
          <ViewTools onPick={setView} view={view} />
          <MoreMenu onChange={setPicked} onPick={setView} picked={picked} view={view} />
          <ToolbarSeparator className="@max-sm:hidden" />
          <ToolbarButton render={<Button />}>
            <PlusIcon aria-hidden="true" />
            <span className="@max-sm:sr-only">New</span>
          </ToolbarButton>
        </Toolbar>
      </TooltipProvider>
      <output className="sr-only">{items.length} found</output>
      {items.length > 0 ? (
        <View items={items} />
      ) : (
        <p className="rounded-2xl border bg-background px-4 py-8 text-center text-muted-foreground text-sm shadow-xs/5">
          Nothing fits these words and filters
        </p>
      )}
    </div>
  );
}
