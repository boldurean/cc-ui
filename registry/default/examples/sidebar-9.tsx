'use client';

import {
  FileTextIcon,
  GripVerticalIcon,
  type LucideIcon,
  PackageIcon,
  PlusIcon,
  ServerIcon,
  ShieldCheckIcon,
  TruckIcon,
} from 'lucide-react';
import { type KeyboardEvent, type PointerEvent, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarContext,
  type SidebarContextProps,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/registry/default/ui/sidebar';

type PageRow = { name: string; Icon: LucideIcon };
type Place = PageRow & { list: 'main' | 'mine' };
type Drag = { from: number; start: number; by: number };

const deliveries = { name: 'Deliveries', Icon: TruckIcon };

const mainPages: PageRow[] = [
  { name: 'Orders', Icon: FileTextIcon },
  { name: 'Stock', Icon: PackageIcon },
  { name: 'Racks', Icon: ServerIcon },
  deliveries,
];

const firstMine: PageRow[] = [
  { name: 'PO-48213', Icon: FileTextIcon },
  { name: 'Rack B4', Icon: ServerIcon },
  { name: 'Firewall license', Icon: ShieldCheckIcon },
  { name: 'Patch cable, 3 m', Icon: PackageIcon },
];

// A row is 32 px tall and 2 px away from the next one.
const rowStep = 34;
const keySteps: Record<string, number> = { ArrowUp: -1, ArrowDown: 1 };

// A state of its own in place of SidebarProvider: no cookie and no ⌘B inside a page that has both.
const ownState: SidebarContextProps = {
  state: 'expanded',
  open: true,
  setOpen: () => undefined,
  openMobile: false,
  setOpenMobile: () => undefined,
  isMobile: false,
  toggleSidebar: () => undefined,
};

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const moveRow = (rows: PageRow[], from: number, to: number) =>
  rows.toSpliced(from, 1).toSpliced(to, 0, ...rows.slice(from, from + 1));

const toTarget = ({ from, by }: Drag) => from + Math.round(by / rowStep);

// The held row follows the pointer, the rows it passes step aside.
const toShift = (index: number, drag: Drag | null) => {
  if (!drag) return 0;
  if (index === drag.from) return drag.by;
  if (index > drag.from && index <= toTarget(drag)) return -rowStep;
  if (index < drag.from && index >= toTarget(drag)) return rowStep;
  return 0;
};

// Rows glide only during a drag. On the drop they already stand in their new place.
const toRowClass = (index: number, drag: Drag | null) => {
  if (!drag) return undefined;
  if (index === drag.from) return 'z-10';
  return 'transition-[translate] duration-150 ease-out motion-reduce:transition-none';
};

type RowProps = { page: PageRow; isCurrent: boolean; held?: boolean; onPick: () => void };

const RowButton = ({ page: { name, Icon }, isCurrent, held = false, onPick }: RowProps) => (
  <SidebarMenuButton
    aria-current={isCurrent ? 'page' : undefined}
    className={held ? 'bg-background text-foreground shadow-lg/8 hover:bg-background' : undefined}
    isActive={isCurrent}
    onClick={onPick}
  >
    <Icon aria-hidden="true" />
    <span>{name}</span>
  </SidebarMenuButton>
);

type GripProps = {
  name: string;
  index: number;
  last: number;
  drag: Drag | null;
  onDrag: (drag: Drag | null) => void;
  onMove: (from: number, to: number) => void;
};

const Grip = ({ name, index, last, drag, onDrag, onMove }: GripProps) => {
  const grab = (event: PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    onDrag({ from: index, start: event.clientY, by: 0 });
  };
  const pull = (event: PointerEvent) => {
    if (!drag) return;
    const by = clamp(event.clientY - drag.start, -index * rowStep, (last - index) * rowStep);
    onDrag({ ...drag, by });
  };
  const nudge = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = keySteps[event.key] ?? 0;
    if (step === 0) return;
    event.preventDefault();
    const grip = event.currentTarget;
    flushSync(() => onMove(index, clamp(index + step, 0, last)));
    // A row that changes its place in the list loses the focus.
    grip.focus();
  };

  return (
    <SidebarMenuAction
      aria-label={`Move ${name} with the arrow keys`}
      className="cursor-grab touch-none active:cursor-grabbing pointer-coarse:opacity-100"
      onKeyDown={nudge}
      onPointerCancel={() => onDrag(null)}
      onPointerDown={grab}
      onPointerMove={pull}
      onPointerUp={() => drag && onMove(index, toTarget(drag))}
      showOnHover
      type="button"
    >
      <GripVerticalIcon aria-hidden="true" />
    </SidebarMenuAction>
  );
};

type MyPagesProps = {
  pages: PageRow[];
  current: Place;
  onOrder: (pages: PageRow[]) => void;
  onPick: (page: PageRow) => void;
};

const MyPages = ({ pages, current, onOrder, onPick }: MyPagesProps) => {
  const [drag, setDrag] = useState<Drag | null>(null);
  const [said, setSaid] = useState('');
  const move = (from: number, to: number) => {
    setDrag(null);
    if (from === to) return;
    onOrder(moveRow(pages, from, to));
    setSaid(`${pages.at(from)?.name} is now number ${to + 1} of ${pages.length}`);
  };

  return (
    <div className="relative">
      {drag && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-8 rounded-lg border border-cobalt-500/40 border-dashed bg-cobalt-500/6"
          style={{ translate: `0 ${toTarget(drag) * rowStep}px` }}
        />
      )}
      <SidebarMenu aria-label="My pages" className="gap-0.5">
        {pages.map((page, index) => (
          <SidebarMenuItem
            className={toRowClass(index, drag)}
            key={page.name}
            style={{ translate: `0 ${toShift(index, drag)}px` }}
          >
            <RowButton
              held={drag?.from === index}
              isCurrent={current.list === 'mine' && current.name === page.name}
              onPick={() => onPick(page)}
              page={page}
            />
            <Grip
              drag={drag}
              index={index}
              last={pages.length - 1}
              name={page.name}
              onDrag={setDrag}
              onMove={move}
            />
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <output className="sr-only">{said}</output>
    </div>
  );
};

const Page = ({ title }: { title: string }) => (
  <div className="min-w-0 flex-1 py-2 pe-2 @max-sm:hidden">
    <div className="flex h-full flex-col gap-5 rounded-xl border bg-background p-5">
      <p aria-live="polite" className="font-semibold text-base text-foreground">
        {title}
      </p>
      <div aria-hidden="true" className="grid grid-cols-2 gap-x-2 gap-y-3 *:bg-muted">
        <span className="h-14 rounded-lg" />
        <span className="h-14 rounded-lg" />
        <span className="col-span-2 h-2 w-7/8 rounded-sm" />
        <span className="col-span-2 h-2 w-16/25 rounded-sm" />
      </div>
    </div>
  </div>
);

export function Sidebar9() {
  const [current, setCurrent] = useState<Place>({ ...deliveries, list: 'main' });
  const [mine, setMine] = useState(firstMine);
  const isMine = mine.some(({ name }) => name === current.name);
  const addCurrent = () =>
    isMine ? undefined : setMine([...mine, { name: current.name, Icon: current.Icon }]);

  return (
    <SidebarContext.Provider value={ownState}>
      <div className="@container w-full max-w-md">
        <div className="flex h-107.5 overflow-hidden rounded-2xl border bg-sidebar">
          <Sidebar aria-label="Main" className="w-52 shrink-0 @max-sm:w-full" collapsible="none">
            <SidebarContent className="gap-0">
              <SidebarGroup>
                <SidebarMenu className="gap-0.5">
                  {mainPages.map((page) => (
                    <SidebarMenuItem key={page.name}>
                      <RowButton
                        isCurrent={current.list === 'main' && current.name === page.name}
                        onPick={() => setCurrent({ ...page, list: 'main' })}
                        page={page}
                      />
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
              <SidebarGroup>
                <SidebarGroupLabel className="font-semibold text-foreground">
                  My pages
                </SidebarGroupLabel>
                <SidebarGroupAction
                  aria-disabled={isMine}
                  aria-label={
                    isMine ? `${current.name} is in my pages` : `Add ${current.name} to my pages`
                  }
                  className="aria-disabled:opacity-50 aria-disabled:hover:bg-transparent"
                  onClick={addCurrent}
                  type="button"
                >
                  <PlusIcon aria-hidden="true" />
                </SidebarGroupAction>
                <MyPages
                  current={current}
                  onOrder={setMine}
                  onPick={(page) => setCurrent({ ...page, list: 'mine' })}
                  pages={mine}
                />
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <Page title={current.name} />
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
