'use client';

import { cn } from 'cn';
import {
  HandIcon,
  MousePointer2Icon,
  Rows3Icon,
  SplineIcon,
  TypeIcon,
  Undo2Icon,
} from 'lucide-react';
import { type PointerEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/registry/default/ui/toolbar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

type Plan = { picked: string; free: string[]; walls: string[]; names: string[] };

const firstPlan: Plan = { picked: 'B4', free: ['D6', 'D7', 'D8'], walls: [], names: [] };
const rows = ['A', 'B', 'C', 'D'];
const columns = [1, 2, 3, 4, 5, 6, 7, 8];
const corners = ['-start-1 -top-1', '-end-1 -top-1', '-start-1 -bottom-1', '-end-1 -bottom-1'];

const toggled = (list: string[], one: string) =>
  list.includes(one) ? list.filter((other) => other !== one) : [...list, one];

// What a press on a place does to the plan, one way per tool.
const tools = {
  pick: {
    name: 'Pick a place',
    Icon: MousePointer2Icon,
    use: (plan: Plan, place: string) => (plan.picked === place ? plan : { ...plan, picked: place }),
  },
  move: { name: 'Move the view', Icon: HandIcon, use: (plan: Plan) => plan },
  rack: {
    name: 'Add or remove a rack',
    Icon: Rows3Icon,
    use: (plan: Plan, place: string) => ({ ...plan, free: toggled(plan.free, place) }),
  },
  wall: {
    name: 'Draw a wall',
    Icon: SplineIcon,
    use: (plan: Plan, place: string) => ({ ...plan, walls: toggled(plan.walls, place) }),
  },
  text: {
    name: 'Write the name',
    Icon: TypeIcon,
    use: (plan: Plan, place: string) => ({ ...plan, names: toggled(plan.names, place) }),
  },
};

type ToolName = keyof typeof tools;
const viewTools = ['pick', 'move'] as const;
const drawTools = ['rack', 'wall', 'text'] as const;
const toolNames = [...viewTools, ...drawTools];

const Tool = ({ tool }: { tool: ToolName }) => {
  const { name, Icon } = tools[tool];
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <ToolbarButton aria-label={name} render={<ToggleGroupItem value={tool} />}>
            <Icon aria-hidden="true" />
          </ToolbarButton>
        }
      />
      <TooltipPopup side="right" sideOffset={8}>
        {name}
      </TooltipPopup>
    </Tooltip>
  );
};

type ToolsProps = {
  tool: ToolName;
  onPick: (tool: ToolName) => void;
  onUndo: () => void;
  canUndo: boolean;
};

const Tools = ({ tool, onPick, onUndo, canUndo }: ToolsProps) => (
  <TooltipProvider>
    <Toolbar aria-label="Plan tools" className="shrink-0 flex-col" orientation="vertical">
      <ToggleGroup
        aria-label="Tool"
        className="flex-col gap-1"
        onValueChange={(next) => onPick(toolNames.find((name) => name === next.at(0)) ?? tool)}
        orientation="vertical"
        value={[tool]}
      >
        {viewTools.map((name) => (
          <Tool key={name} tool={name} />
        ))}
        <ToolbarSeparator />
        {drawTools.map((name) => (
          <Tool key={name} tool={name} />
        ))}
      </ToggleGroup>
      <ToolbarSeparator />
      <Tooltip>
        <TooltipTrigger
          render={
            <ToolbarButton
              aria-label="Undo"
              disabled={!canUndo}
              onClick={onUndo}
              render={<Button size="icon" variant="ghost" />}
            >
              <Undo2Icon aria-hidden="true" />
            </ToolbarButton>
          }
        />
        <TooltipPopup side="right" sideOffset={8}>
          Undo
        </TooltipPopup>
      </Tooltip>
    </Toolbar>
  </TooltipProvider>
);

type PlaceProps = { place: string; plan: Plan; onPress: () => void; className?: string };

const Place = ({ place, plan, onPress, className }: PlaceProps) => {
  const picked = plan.picked === place;
  const free = plan.free.includes(place);
  const walled = plan.walls.includes(place);
  return (
    <button
      aria-label={`${place}, ${free ? 'free' : 'rack'}${walled ? ', wall' : ''}`}
      aria-pressed={picked}
      className={cn(
        'relative -ms-px aspect-square border text-xs outline-none [cursor:inherit] focus-visible:z-20 focus-visible:ring-2 focus-visible:ring-ring',
        free ? 'border-dashed' : 'bg-muted',
        picked && 'z-10 border-primary border-solid bg-primary/8 font-semibold text-primary',
        className
      )}
      onClick={onPress}
      type="button"
    >
      {picked || plan.names.includes(place) ? place : null}
      {walled && <span className="absolute -inset-y-1.5 -end-0.5 w-1 bg-muted-foreground" />}
      {picked &&
        corners.map((corner) => (
          <span
            className={cn('absolute size-1.5 border border-primary bg-background', corner)}
            key={corner}
          />
        ))}
    </button>
  );
};

const Door = () => (
  <svg
    aria-hidden="true"
    className="absolute end-8 -bottom-[3px] h-12.75 w-12 fill-none stroke-muted-foreground @max-sm:end-2"
    viewBox="0 0 48 51"
  >
    <path className="fill-background stroke-none" d="M0 48h48v3H0z" />
    <path d="M.75 51V3A47 47 0 0 1 47.25 49.5" strokeWidth="1.5" />
  </svg>
);

const Room = ({ plan, onPress }: { plan: Plan; onPress: (place: string) => void }) => (
  <div className="relative flex h-full flex-col justify-between rounded-xs border-3 border-muted-foreground px-5 py-5 @max-sm:px-2">
    <ul className="flex flex-col gap-4">
      {rows.map((row) => (
        <li className="flex items-center" key={row}>
          <span className="w-6 shrink-0 font-medium text-muted-foreground text-xs @max-sm:w-4">
            {row}
          </span>
          <div className="grid flex-1 grid-cols-8 ps-px @max-sm:grid-cols-6">
            {columns.map((column) => (
              <Place
                className={column > 6 ? '@max-sm:hidden' : undefined}
                key={column}
                onPress={() => onPress(`${row}${column}`)}
                place={`${row}${column}`}
                plan={plan}
              />
            ))}
          </div>
        </li>
      ))}
    </ul>
    <p className="flex items-center gap-12 text-muted-foreground text-xs @max-sm:gap-4">
      <span className="border border-muted-foreground px-5 py-1 @max-sm:px-2">Cooling</span>
      Hall 1
    </p>
    <Door />
  </div>
);

// The view moves a little way in each direction, so the room never gets lost.
const within = (offset: number) => Math.min(32, Math.max(-32, offset));

export function Toolbar6() {
  const [tool, setTool] = useState<ToolName>('pick');
  const [history, setHistory] = useState([firstPlan]);
  const [view, setView] = useState({ x: 0, y: 0 });
  const plan = history.at(-1) ?? firstPlan;

  const press = (place: string) => {
    const next = tools[tool].use(plan, place);
    if (next !== plan) setHistory([...history, next]);
  };

  const drag = ({ buttons, movementX, movementY }: PointerEvent) => {
    if (tool !== 'move' || buttons !== 1) return;
    setView(({ x, y }) => ({ x: within(x + movementX), y: within(y + movementY) }));
  };

  return (
    <div className="@container w-full max-w-md rounded-2xl border bg-background shadow-xs/5">
      <div className="flex items-center gap-4 p-4 @max-sm:gap-3 @max-sm:p-3">
        <Tools
          canUndo={history.length > 1}
          onPick={setTool}
          onUndo={() => setHistory(history.slice(0, -1))}
          tool={tool}
        />
        <div
          className={cn(
            'h-78 min-w-0 flex-1 overflow-hidden',
            tool === 'move' && 'cursor-grab touch-none select-none active:cursor-grabbing'
          )}
          onPointerMove={drag}
        >
          <div className="h-full" style={{ translate: `${view.x}px ${view.y}px` }}>
            <Room onPress={press} plan={plan} />
          </div>
        </div>
      </div>
    </div>
  );
}
