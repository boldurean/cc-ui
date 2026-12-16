'use client';

import { CheckIcon, EllipsisIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import { Menu, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

// What is in the photo: the floor, the thing, its thin lines and the damage.
type Photo = {
  id: string;
  name: string;
  floor: string;
  shape: string;
  lines?: string;
  damage?: string;
  turned?: boolean;
};

const firstPhotos: Photo[] = [
  {
    id: 'box',
    name: 'Box with a crack',
    floor: 'M0 84h96v28H0z',
    shape: 'M24 46h48v40H24z',
    damage: 'M52 46l-6 10 8 6-7 10 4 6',
  },
  {
    id: 'open',
    name: 'Box that came open',
    floor: 'M0 84h96v28H0z',
    shape: 'M26 56h44v32H26z',
    lines: 'M26 56L14 46M70 56l12-10M26 56l10-12h24l10 12',
  },
  {
    id: 'cabinet',
    name: 'Cabinet',
    floor: 'M0 92h96v20H0z',
    shape: 'M26 86h10v8H26zM60 86h10v8H60zM20 24h56v62H20z',
    lines: 'M48 24v62M43 52v8M53 52v8',
  },
  {
    id: 'dented',
    name: 'Box with a dent',
    floor: 'M0 84h96v28H0z',
    shape: 'M22 58l26-8 24 10-4 28H26z',
    lines: 'M22 58l24 10 26-8M46 68l-1 20',
  },
  {
    id: 'rack',
    name: 'Rack',
    floor: 'M0 92h96v20H0z',
    shape: 'M28 16h40v80H28z',
    lines: 'M28 24h40M28 32h40M28 40h40',
  },
  {
    id: 'laptop',
    name: 'Laptop with a cracked screen',
    floor: 'M0 82h96v30H0z',
    shape: 'M24 34h50a4 4 0 0 1 4 4v34H20V38a4 4 0 0 1 4-4zM12 72h74l-4 8H16z',
    damage: 'M78 44l-10 6 6 6-10 8',
  },
  {
    id: 'pallet',
    name: 'Pallet',
    floor: 'M0 84h96v28H0z',
    shape: 'M18 72h10v12H18zM43 72h10v12H43zM68 72h10v12H68zM14 66h68v6H14zM14 84h68v5H14z',
  },
  {
    id: 'screen',
    name: 'Screen with a crack',
    floor: 'M0 86h96v26H0z',
    shape: 'M42 72h12v14H42zM32 86h32v4H32zM16 30h64v42H16z',
    damage: 'M30 30l8 12-6 8 10 10',
    turned: true,
  },
  {
    id: 'server',
    name: 'Server with a bent corner',
    floor: 'M0 78h96v34H0z',
    shape: 'M10 56h66l10 8v18H10z',
    lines: 'M18 69h26M60 65v8M67 65v8M74 65v8',
    damage: 'M76 56l2 7 8 1',
  },
];

const deleteWords: Record<number, string> = {
  1: 'Delete photo',
  2: 'Delete both',
  3: 'Delete all three',
  4: 'Delete all four',
  5: 'Delete all five',
  6: 'Delete all six',
  7: 'Delete all seven',
  8: 'Delete all eight',
  9: 'Delete all nine',
};

const photosOf = (count: number) => `${count} ${count === 1 ? 'photo' : 'photos'}`;

const PhotoDrawing = ({ floor, shape, lines, damage, turned }: Photo) => (
  <svg
    aria-hidden="true"
    className={`size-full fill-none stroke-foreground/28 transition-transform duration-200 motion-reduce:transition-none ${turned ? 'scale-125 -rotate-90' : ''}`}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 96 112"
  >
    <path className="fill-foreground/5 stroke-none" d={floor} />
    <path className="fill-background" d={shape} />
    <path d={lines} />
    <path className="stroke-foreground/56" d={damage} />
  </svg>
);

type Act = 'report' | 'send' | 'turn' | 'delete';

type ActionsProps = { count: number; onAct: (act: Act) => void };

// One list for both menus: the items of a context menu are the items of a menu.
const PhotoActions = ({ count, onAct }: ActionsProps) => (
  <>
    <ContextMenuGroup>
      <ContextMenuGroupLabel>{photosOf(count)}</ContextMenuGroupLabel>
      <ContextMenuItem onClick={() => onAct('report')}>Add to the report</ContextMenuItem>
      <ContextMenuItem onClick={() => onAct('send')}>Send to Hartmann</ContextMenuItem>
      <ContextMenuItem onClick={() => onAct('turn')}>Turn upright</ContextMenuItem>
    </ContextMenuGroup>
    <ContextMenuSeparator />
    <ContextMenuItem onClick={() => onAct('delete')} variant="destructive">
      {deleteWords[count]}
    </ContextMenuItem>
  </>
);

// The same actions for people without a right click: touch, keyboard, or a trackpad.
const PickedMenu = (props: ActionsProps) => (
  <Menu>
    <MenuTrigger
      disabled={props.count === 0}
      render={<Button aria-label="Actions for the picked photos" size="icon-sm" variant="ghost" />}
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="w-44">
      <PhotoActions {...props} />
    </MenuPopup>
  </Menu>
);

type PhotoTileProps = ActionsProps & {
  photo: Photo;
  isPicked: boolean;
  onPick: () => void;
  onPickOnly: () => void;
};

const PhotoTile = ({ photo, count, isPicked, onAct, onPick, onPickOnly }: PhotoTileProps) => (
  // A right click on a photo outside the pick starts a new pick with that one photo.
  <ContextMenu onOpenChange={(open) => (open && !isPicked ? onPickOnly() : undefined)}>
    <ContextMenuTrigger render={<li className="relative select-none" />}>
      <button
        aria-label={photo.turned ? `${photo.name}, on its side` : photo.name}
        aria-pressed={isPicked}
        className="block aspect-[96/112] w-full overflow-hidden rounded-xl border-2 border-transparent bg-muted outline-none ring-ring ring-offset-1 ring-offset-background focus-visible:ring-2 aria-pressed:border-primary"
        onClick={onPick}
        type="button"
      >
        <PhotoDrawing {...photo} />
      </button>
      {isPicked && (
        <span className="pointer-events-none absolute start-2 top-2 flex size-4.5 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <CheckIcon aria-hidden="true" className="size-3" strokeWidth={3} />
        </span>
      )}
    </ContextMenuTrigger>
    <ContextMenuPopup className="w-44">
      <PhotoActions count={count} onAct={onAct} />
    </ContextMenuPopup>
  </ContextMenu>
);

const doneWords: Record<Act, string> = {
  report: 'added to the report',
  send: 'sent to Hartmann',
  turn: 'turned upright',
  delete: 'deleted',
};

export function ContextMenu13() {
  const [photos, setPhotos] = useState(firstPhotos);
  const [picked, setPicked] = useState(['box', 'open', 'dented']);
  const [note, setNote] = useState('Right-click a picked photo or press ⋯');

  const pick = (id: string) =>
    setPicked(picked.includes(id) ? picked.filter((other) => other !== id) : [...picked, id]);
  const turnUpright = () =>
    setPhotos(
      photos.map((photo) => (picked.includes(photo.id) ? { ...photo, turned: false } : photo))
    );
  const remove = () => {
    setPhotos(photos.filter(({ id }) => !picked.includes(id)));
    setPicked([]);
  };
  const act = (what: Act) => {
    setNote(`${photosOf(picked.length)} ${doneWords[what]}`);
    if (what === 'turn') turnUpright();
    if (what === 'delete') remove();
  };

  return (
    <div className="flex w-full max-w-82 flex-col gap-3">
      <Card>
        <CardHeader className="px-4 py-4">
          <CardTitle>Damage photos</CardTitle>
          <CardAction className="-me-1.5 gap-1 text-muted-foreground text-sm tabular-nums">
            <span aria-live="polite">
              {picked.length} of {photos.length}
              <span className="max-sm:sr-only"> picked</span>
            </span>
            <PickedMenu count={picked.length} onAct={act} />
          </CardAction>
        </CardHeader>
        <CardPanel className="p-3 pt-0">
          <ul className="grid grid-cols-3 gap-2">
            {photos.map((photo) => (
              <PhotoTile
                count={picked.length}
                isPicked={picked.includes(photo.id)}
                key={photo.id}
                onAct={act}
                onPick={() => pick(photo.id)}
                onPickOnly={() => setPicked([photo.id])}
                photo={photo}
              />
            ))}
          </ul>
          {photos.length === 0 && (
            <p className="py-8 text-center text-muted-foreground text-sm">No photos left</p>
          )}
        </CardPanel>
      </Card>
      <p aria-live="polite" className="text-center text-muted-foreground text-xs">
        {note}
      </p>
    </div>
  );
}
