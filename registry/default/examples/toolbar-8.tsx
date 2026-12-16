'use client';

import {
  ChevronDownIcon,
  EllipsisIcon,
  FlipHorizontalIcon,
  type LucideIcon,
  RotateCcwIcon,
  RotateCwIcon,
  XIcon,
} from 'lucide-react';
import { type ReactElement, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@/registry/default/ui/menu';
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from '@/registry/default/ui/toolbar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const photo = { width: 430, height: 332 };

const shapes = {
  photo: { name: '4 : 3', width: 240, height: 180 },
  wide: { name: '16 : 9', width: 240, height: 135 },
  square: { name: '1 : 1', width: 180, height: 180 },
  tall: { name: '3 : 4', width: 135, height: 180 },
};

const shapeNames = ['photo', 'wide', 'square', 'tall'] as const;

type Edit = { turn: number; mirrored: boolean; shape: keyof typeof shapes };
const firstEdit: Edit = { turn: 0, mirrored: false, shape: 'photo' };

// The part of the photo that stays, always from its middle.
const cutOf = ({ shape }: Edit) => {
  const { width, height } = shapes[shape];
  return { x: (photo.width - width) / 2, y: (photo.height - height) / 2, width, height };
};

// A photo on its side gets smaller, so all of it still fits.
const transformOf = ({ turn, mirrored }: Edit) =>
  `scaleX(${mirrored ? -1 : 1}) rotate(${turn}deg) scale(${turn % 180 === 0 ? 1 : photo.height / photo.width})`;

const describe = ({ turn, mirrored, shape }: Edit) =>
  [
    `Cut ${shapes[shape].name}`,
    turn % 360 === 0 ? null : `turned ${((turn % 360) + 360) % 360} degrees`,
    mirrored ? 'mirrored' : null,
  ]
    .filter((part) => part !== null)
    .join(', ');

const Rack = () => (
  <>
    <path className="fill-foreground/10" d="M0 0h430v312H0z" />
    <path className="fill-foreground/24" d="M0 312h430v20H0z" />
    <path className="fill-foreground/12" d="M0 14h107v298H0zM323 14h107v298H323z" />
    <path className="fill-foreground/40" d="M113 14h204v298H113z" />
    <path className="fill-foreground/50" d="M123 24h184v278H123z" />
    <path
      className="fill-background/84"
      d="M127 28h176v14H127zM127 45h176v14H127zM127 66h176v14H127zM127 83h176v14H127zM127 100h176v14H127zM127 121h176v30H127zM127 154h176v30H127zM127 187h176v30H127zM127 224h176v56H127z"
    />
    <g className="fill-none stroke-foreground/36">
      <path d="M135 35h151M135 52h151" strokeDasharray="8 5" strokeWidth="6" />
      <path d="M135 73h110M135 90h110M135 107h110" strokeDasharray="4 3" strokeWidth="4" />
      <path d="M285 73h10M285 90h10M285 107h10" strokeWidth="6" />
      <path d="M132 136h165M132 169h165M132 202h165" strokeDasharray="18 3" strokeWidth="20" />
      <path d="M137 236h156M137 244h156M137 252h156M137 260h156M137 268h156" strokeWidth="3" />
    </g>
    <path className="fill-foreground/72" d="M216 159h18v20h-18z" />
  </>
);

const CutFrame = ({ edit }: { edit: Edit }) => {
  const { x, y, width, height } = cutOf(edit);
  const [right, bottom] = [x + width, y + height];
  return (
    <g className="fill-none">
      <path
        className="stroke-background/60"
        d={`M${x + width / 3} ${y}v${height}M${x + (width * 2) / 3} ${y}v${height}M${x} ${y + height / 3}h${width}M${x} ${y + (height * 2) / 3}h${width}`}
      />
      <path
        className="stroke-primary"
        d={`M${x} ${y}h${width}v${height}H${x}z`}
        strokeWidth="1.5"
      />
      <path
        className="stroke-primary"
        d={`M${x} ${y + 20}V${y}h20M${right - 20} ${y}H${right}v20M${right} ${bottom - 20}V${bottom}h-20M${x + 20} ${bottom}H${x}v-20`}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
    </g>
  );
};

const Photo = ({ edit, done }: { edit: Edit; done: boolean }) => {
  const { x, y, width, height } = cutOf(edit);
  return (
    <svg
      aria-label="Photo of a rack from the front"
      className="block h-auto w-full rounded-xl bg-muted"
      role="img"
      viewBox={done ? `${x} ${y} ${width} ${height}` : `0 0 ${photo.width} ${photo.height}`}
      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
    >
      <g
        className="transition-transform duration-200 ease-out motion-reduce:transition-none"
        style={{ transform: transformOf(edit), transformOrigin: '215px 166px' }}
      >
        <Rack />
      </g>
      <path
        className={done ? 'fill-background' : 'fill-background/70'}
        d={`M0 0h${photo.width}v${photo.height}H0zM${x} ${y}h${width}v${height}H${x}z`}
        fillRule="evenodd"
      />
      {!done && <CutFrame edit={edit} />}
    </svg>
  );
};

type ToolProps = {
  name: string;
  Icon: LucideIcon;
  className?: string;
  onClick?: () => void;
  render?: ReactElement;
};

const iconButton = <Button size="icon" variant="ghost" />;

const Tool = ({ name, Icon, render = iconButton, ...props }: ToolProps) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <ToolbarButton aria-label={name} render={render} {...props}>
          <Icon aria-hidden="true" />
        </ToolbarButton>
      }
    />
    <TooltipPopup sideOffset={8}>{name}</TooltipPopup>
  </Tooltip>
);

type ToolsProps = { edit: Edit; onChange: (change: Partial<Edit>) => void };

const ShapeMenu = ({ edit, onChange }: ToolsProps) => (
  <Menu>
    <ToolbarButton
      render={<MenuTrigger render={<Button className="@max-2xs:px-1.5" variant="ghost" />} />}
    >
      <span className="sr-only">Shape, </span>
      <span className="tabular-nums">{shapes[edit.shape].name}</span>
      <ChevronDownIcon aria-hidden="true" />
    </ToolbarButton>
    <MenuPopup align="start" side="top">
      <MenuRadioGroup onValueChange={(shape) => onChange({ shape })} value={edit.shape}>
        {shapeNames.map((name) => (
          <MenuRadioItem closeOnClick key={name} value={name}>
            {shapes[name].name}
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </MenuPopup>
  </Menu>
);

type Turn = { name: string; Icon: LucideIcon; onClick: () => void };

const toTurns = ({ edit, onChange }: ToolsProps): Turn[] => {
  // In the mirror a turn goes the other way round.
  const turn = (degrees: number) =>
    onChange({ turn: edit.turn + (edit.mirrored ? -degrees : degrees) });
  return [
    { name: 'Turn left', Icon: RotateCcwIcon, onClick: () => turn(-90) },
    { name: 'Turn right', Icon: RotateCwIcon, onClick: () => turn(90) },
    {
      name: 'Mirror',
      Icon: FlipHorizontalIcon,
      onClick: () => onChange({ mirrored: !edit.mirrored }),
    },
  ];
};

// On a narrow card the turns wait here, so every tool stays within reach.
const MoreMenu = ({ turns }: { turns: Turn[] }) => (
  <Menu>
    <Tool
      Icon={EllipsisIcon}
      className="@sm:hidden"
      name="More"
      render={<MenuTrigger render={iconButton} />}
    />
    <MenuPopup align="start" side="top">
      {turns.map(({ name, Icon, onClick }) => (
        <MenuItem key={name} onClick={onClick}>
          <Icon aria-hidden="true" />
          {name}
        </MenuItem>
      ))}
    </MenuPopup>
  </Menu>
);

const EditTools = ({ edit, onChange, disabled }: ToolsProps & { disabled: boolean }) => {
  const turns = toTurns({ edit, onChange });
  return (
    <ToolbarGroup disabled={disabled}>
      {turns.map((turn) => (
        <Tool className="@max-sm:hidden" key={turn.name} {...turn} />
      ))}
      <ToolbarSeparator className="mx-1 @max-sm:hidden" />
      <ShapeMenu edit={edit} onChange={onChange} />
      <MoreMenu turns={turns} />
    </ToolbarGroup>
  );
};

export function Toolbar8() {
  const [edit, setEdit] = useState(firstEdit);
  const [done, setDone] = useState(false);

  return (
    <div className="@container flex w-full max-w-md flex-col gap-2 rounded-3xl border bg-background p-2 shadow-xs/5">
      <Photo done={done} edit={edit} />
      <TooltipProvider>
        <Toolbar aria-label="Photo" className="@max-sm:gap-1 @max-2xs:p-0.5">
          <EditTools
            disabled={done}
            edit={edit}
            onChange={(change) => setEdit({ ...edit, ...change })}
          />
          {!done && (
            <ToolbarButton
              className="ms-auto"
              onClick={() => setEdit(firstEdit)}
              render={<Button variant="ghost" />}
            >
              <span className="@max-sm:sr-only">Cancel</span>
              <XIcon aria-hidden="true" className="@sm:hidden" />
            </ToolbarButton>
          )}
          <ToolbarButton
            className={done ? 'ms-auto' : undefined}
            onClick={() => setDone(!done)}
            render={<Button />}
          >
            {done ? 'Edit' : 'Save'}
          </ToolbarButton>
        </Toolbar>
      </TooltipProvider>
      <output className="sr-only">{describe(edit)}</output>
    </div>
  );
}
