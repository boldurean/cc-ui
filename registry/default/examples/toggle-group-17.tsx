'use client';

import { ArrowUpRightIcon, PencilIcon, SquareIcon, TypeIcon, Undo2Icon } from 'lucide-react';
import { Fragment, type MouseEvent, type PointerEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupSeparator,
} from '@/registry/default/ui/toggle-group';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

// Every place is measured on the photo, in its own units.
const photo = { width: 408, height: 428 };
const redLight = { x: 291.5, y: 296 };

type Point = { x: number; y: number };

const within = (value: number, edge: number, end: number) =>
  Math.min(end - edge, Math.max(edge, value));

const lineOf = (points: Point[]) => `M${points.map(({ x, y }) => `${x} ${y}`).join('L')}`;

const ringAround = ({ x, y }: Point) =>
  Array.from({ length: 25 }, (_, step) => (step / 24) * 2.1 * Math.PI).map((turn) => ({
    x: x + (16 + turn) * Math.cos(turn),
    y: y + (28 + turn) * Math.sin(turn),
  }));

const arrowOf = (from: Point, to: Point) => {
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const sides = [angle + 2.6, angle - 2.6].map((turn) => ({
    x: to.x + 12 * Math.cos(turn),
    y: to.y + 12 * Math.sin(turn),
  }));
  return `${lineOf([from, to])}${sides.map((side) => lineOf([to, side])).join('')}`;
};

// stamp is what one press leaves, path is how the points turn into a line.
const tools = {
  box: {
    name: 'Box',
    Icon: SquareIcon,
    stamp: ({ x, y }: Point) => [
      { x: x - 12.5, y: y - 28 },
      { x: x + 12.5, y: y + 28 },
    ],
    path: (from: Point, to: Point) => `${lineOf([from])}H${to.x}V${to.y}H${from.x}Z`,
  },
  arrow: {
    name: 'Arrow',
    Icon: ArrowUpRightIcon,
    stamp: ({ x, y }: Point) => [
      { x: x - 44, y: y + 36 },
      { x, y },
    ],
    path: arrowOf,
  },
  pen: {
    name: 'Pen',
    Icon: PencilIcon,
    stamp: ringAround,
    path: (_from: Point, _to: Point, points: Point[]) => lineOf(points),
  },
  text: {
    name: 'Text',
    Icon: TypeIcon,
    stamp: ({ x, y }: Point) => [{ x: within(x, 48, photo.width), y: within(y, 16, photo.height) }],
    path: () => '',
  },
};

type Tool = keyof typeof tools;
type Mark = { id: number; tool: Tool; points: Point[]; words?: string };

const firstMarks: Mark[] = [
  { id: 1, tool: 'box', points: tools.box.stamp(redLight) },
  { id: 2, tool: 'text', points: [{ x: 292, y: 246 }], words: 'Red light' },
];

const isDragged = (points: Point[]) =>
  points.some(({ x, y }) => Math.hypot(x - (points.at(0)?.x ?? x), y - (points.at(0)?.y ?? y)) > 8);

const placeOf = ({ clientX, clientY, currentTarget }: MouseEvent<HTMLElement>): Point => {
  const { left, top, width, height } = currentTarget.getBoundingClientRect();
  return {
    x: ((clientX - left) / width) * photo.width,
    y: ((clientY - top) / height) * photo.height,
  };
};

const servers = [14, 104, 270, 360];
const switches = [72, 328];
const slots = Array.from({ length: 12 }, (_, place) => 107 + place * 22);
const ports = Array.from({ length: 16 }, (_, place) => 107 + place * 16.4);
const fans = [139, 203.7, 268.3, 333];

const Servers = ({ top }: { top: number }) => (
  <g>
    <rect className="fill-gray-500" height="52" rx="3" width="284" x="94" y={top} />
    <path className="stroke-gray-400" d={`M101 ${top + 7}v38M371 ${top + 7}v38`} />
    {slots.map((left) => (
      <g key={left}>
        <rect className="fill-gray-700" height="38" rx="1.5" width="17" x={left} y={top + 7} />
        <circle
          className={top === 270 && left === 283 ? 'fill-destructive' : 'fill-jade-300'}
          cx={left + 8.5}
          cy={top + 39}
          r="1.75"
        />
      </g>
    ))}
  </g>
);

const Switch = ({ top }: { top: number }) => (
  <g>
    <rect className="fill-gray-500" height="26" rx="3" width="284" x="94" y={top} />
    {ports.map((left) => (
      <rect
        className="fill-gray-700"
        height="10"
        key={left}
        rx="1.5"
        width="11"
        x={left}
        y={top + 8}
      />
    ))}
  </g>
);

// A photo looks the same in light and in dark, so its grays are fixed.
const RackPhoto = () => (
  <svg
    aria-label="Rack B2, four rows of servers with green lights. One light in the third row is red"
    className="block h-auto w-full"
    role="img"
    viewBox={`0 0 ${photo.width} ${photo.height}`}
  >
    <rect className="fill-gray-200" height="428" width="408" />
    <rect className="fill-gray-300" height="428" width="288" x="92" />
    <path className="fill-gray-400" d="M76 0h16v428H76zM380 0h16v428h-16z" />
    {servers.map((top) => (
      <Servers key={top} top={top} />
    ))}
    {switches.map((top) => (
      <Switch key={top} top={top} />
    ))}
    <rect className="fill-gray-500" height="102" rx="3" width="284" x="94" y="162" />
    <path className="stroke-gray-400" d="M101 169v88M371 169v88" />
    {fans.map((center) => (
      <g key={center}>
        <circle className="fill-gray-700 stroke-gray-400" cx={center} cy="213" r="27" />
        <circle className="fill-gray-500" cx={center} cy="213" r="8" />
      </g>
    ))}
  </svg>
);

const Lines = ({ marks }: { marks: Mark[] }) => (
  <svg
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 size-full fill-none stroke-destructive"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2.5"
    viewBox={`0 0 ${photo.width} ${photo.height}`}
  >
    {marks.map(({ id, tool, points }) => (
      <path
        d={tools[tool].path(points.at(0) ?? redLight, points.at(-1) ?? redLight, points)}
        key={id}
      />
    ))}
  </svg>
);

// New words start empty and take the focus. Words that stay empty go away again.
const Words = ({ mark, onEmpty }: { mark: Mark; onEmpty: () => void }) => {
  const { x, y } = mark.points.at(0) ?? redLight;

  return (
    <input
      aria-label="Words on the photo"
      autoFocus={mark.words === undefined}
      className="absolute field-sizing-content h-7 min-w-12 max-w-32 -translate-x-1/2 -translate-y-1/2 rounded-md bg-destructive px-2 text-center font-medium text-base text-white outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background sm:h-6 sm:text-xs"
      defaultValue={mark.words}
      maxLength={24}
      onBlur={({ target }) => target.value.trim() === '' && onEmpty()}
      onKeyDown={({ key, currentTarget }) => key === 'Enter' && currentTarget.blur()}
      style={{ left: `${(x / photo.width) * 100}%`, top: `${(y / photo.height) * 100}%` }}
    />
  );
};

type ToolsProps = { picked: Tool[]; onPick: (picked: Tool[]) => void };

const Tools = ({ picked, onPick }: ToolsProps) => (
  <ToggleGroup
    aria-label="Tool"
    className="rounded-lg bg-background shadow-md/10"
    onValueChange={(next) => onPick(next as Tool[])}
    orientation="vertical"
    value={picked}
    variant="outline"
  >
    {Object.entries(tools).map(([id, { name, Icon }], place) => (
      <Fragment key={id}>
        {place > 0 && <ToggleGroupSeparator orientation="horizontal" />}
        <Tooltip>
          <TooltipTrigger
            render={<ToggleGroupItem aria-label={name} data-slot="toggle" value={id} />}
          >
            <Icon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipPopup side="right">{name}</TooltipPopup>
        </Tooltip>
      </Fragment>
    ))}
  </ToggleGroup>
);

const UndoButton = ({ disabled, onUndo }: { disabled: boolean; onUndo: () => void }) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <Button
          aria-label="Undo"
          className="bg-background shadow-md/10 dark:bg-background"
          disabled={disabled}
          focusableWhenDisabled
          onClick={onUndo}
          size="icon"
          variant="outline"
        />
      }
    >
      <Undo2Icon aria-hidden="true" />
    </TooltipTrigger>
    <TooltipPopup side="right">Undo</TooltipPopup>
  </Tooltip>
);

type SheetProps = { tool?: Tool; onMark: (points: Point[]) => void };

// A drag draws from where it starts. One press, or Enter, leaves a mark of the usual size.
const DrawingSheet = ({ tool, onMark }: SheetProps) => {
  const [draft, setDraft] = useState<Point[]>([]);

  const start = (event: PointerEvent<HTMLElement>) => {
    if (tool === 'text' || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDraft([placeOf(event)]);
  };
  const move = (event: PointerEvent<HTMLElement>) => {
    const place = placeOf(event);
    setDraft((points) => (points.length > 0 ? [...points, place] : points));
  };
  const finish = () => {
    if (draft.length > 0) onMark(draft);
    setDraft([]);
  };
  const press = (event: MouseEvent<HTMLElement>) => {
    const byKey = event.detail === 0;
    if (byKey || tool === 'text') onMark([byKey ? redLight : placeOf(event)]);
  };

  return (
    <>
      {tool && isDragged(draft) && <Lines marks={[{ id: 0, tool, points: draft }]} />}
      <button
        aria-label="Mark the red light"
        className="absolute inset-0 cursor-crosshair touch-pan-y outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:cursor-default"
        disabled={tool === undefined}
        onClick={press}
        onPointerCancel={() => setDraft([])}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={finish}
        type="button"
      />
    </>
  );
};

export function ToggleGroup17() {
  const [picked, setPicked] = useState<Tool[]>(['box']);
  const [marks, setMarks] = useState(firstMarks);
  const tool = picked.at(0);

  const add = (points: Point[]) => {
    const place = points.at(0);
    if (tool === undefined || place === undefined) return;
    const id = (marks.at(-1)?.id ?? 0) + 1;
    setMarks([
      ...marks,
      { id, tool, points: isDragged(points) ? points : tools[tool].stamp(place) },
    ]);
  };
  const remove = (gone: number) => setMarks((current) => current.filter(({ id }) => id !== gone));

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="@container h-12 flex-row items-center gap-2 py-0 ps-4 pe-2">
        <FrameTitle>Rack B2, Cork</FrameTitle>
        <p className="flex-1 text-muted-foreground text-sm">
          <span className="@max-sm:hidden">Photo 1 of 2</span>
        </p>
        <Button size="sm" variant="outline">
          Attach to ticket
        </Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <RackPhoto />
        <Lines marks={marks} />
        <DrawingSheet onMark={add} tool={tool} />
        {marks
          .filter((mark) => mark.tool === 'text')
          .map((mark) => (
            <Words key={mark.id} mark={mark} onEmpty={() => remove(mark.id)} />
          ))}
        <TooltipProvider>
          <div className="absolute start-[5%] top-3.5 flex flex-col gap-2">
            <Tools onPick={setPicked} picked={picked} />
            <UndoButton disabled={marks.length === 0} onUndo={() => setMarks(marks.slice(0, -1))} />
          </div>
        </TooltipProvider>
        <p aria-live="polite" className="sr-only">
          {marks.length === 1 ? '1 mark' : `${marks.length} marks`} on the photo
        </p>
      </FramePanel>
    </Frame>
  );
}
