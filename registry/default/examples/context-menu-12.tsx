'use client';

import { EllipsisIcon } from 'lucide-react';
import { Fragment, type KeyboardEvent, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/registry/default/ui/button';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import { Input } from '@/registry/default/ui/input';
import { Menu, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

type PaperFile = { id: string; name: string; photo?: boolean; lines?: string; detail?: string };

const firstFiles: PaperFile[] = [
  { id: 'invoice', name: 'Invoice.pdf', lines: 'M10 26h16M10 33h24M10 40h24' },
  {
    id: 'packing',
    name: 'Packing.pdf',
    lines: 'M10 25h4M19 25h15M10 33h4M19 33h15M10 41h4M19 41h15',
  },
  { id: 'plan', name: 'Rack plan.pdf', detail: 'M14 23h16v24H14zM14 29h16M14 35h16M14 41h16' },
  {
    id: 'signed',
    name: 'Signed.pdf',
    lines: 'M10 27h24M10 34h14',
    detail: 'M22 45c3-5 4-5 4-2s2 1 3-1 2 2 5 1',
  },
  { id: 'pallet', name: 'Pallet.jpg', photo: true },
];

// One list for the menu and for the keyboard, so a key in the menu is a key that works.
const actions = [
  { id: 'open', name: 'Open', keys: '⌘O' },
  { id: 'rename', name: 'Rename…', keys: 'F2' },
  { id: 'copy', name: 'Copy link', keys: '⇧⌘C' },
  { id: 'download', name: 'Download', keys: '⌘S' },
  { id: 'delete', name: 'Delete', keys: '⌫' },
] as const;

type Action = (typeof actions)[number]['id'];

const signs: Record<string, string> = { Backspace: '⌫', Delete: '⌫' };

const keysOf = ({ key, ctrlKey, metaKey, shiftKey }: KeyboardEvent) =>
  `${shiftKey ? '⇧' : ''}${ctrlKey || metaKey ? '⌘' : ''}${signs[key] ?? key.toUpperCase()}`;

const PhotoDrawing = () => (
  <svg aria-hidden="true" className="h-14 fill-background stroke-foreground/24" viewBox="0 0 56 56">
    <rect className="fill-muted" height="42" rx="6" strokeWidth="1.5" width="54" x="1" y="7" />
    <path d="M18 22h20v16H18zM24 22v6h8v-6" strokeLinejoin="round" strokeWidth="1.5" />
    <path d="M12 41h32" strokeLinecap="round" strokeWidth="1.5" />
  </svg>
);

const PaperDrawing = ({ lines, detail }: Pick<PaperFile, 'detail' | 'lines'>) => (
  <svg aria-hidden="true" className="h-14 fill-none stroke-foreground/24" viewBox="0 0 44 56">
    <path
      className="fill-background"
      d="M6 1h22l15 15v34a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5V6a5 5 0 0 1 5-5z"
      strokeWidth="1.5"
    />
    <path d="M28 1v10a5 5 0 0 0 5 5h10" strokeWidth="1.5" />
    <path className="stroke-foreground/16" d={lines} strokeLinecap="round" strokeWidth="2.5" />
    <path className="stroke-foreground/40" d={detail} strokeLinecap="round" strokeWidth="1.5" />
  </svg>
);

type ActProps = { onAct: (id: Action) => void };

// One list for both menus: the items of a context menu are the items of a menu.
const FileActions = ({ onAct }: ActProps) =>
  actions.map(({ id, name, keys }) => (
    <Fragment key={id}>
      {id === 'delete' && <ContextMenuSeparator />}
      <ContextMenuItem
        onClick={() => onAct(id)}
        variant={id === 'delete' ? 'destructive' : 'default'}
      >
        {name}
        <ContextMenuShortcut>{keys}</ContextMenuShortcut>
      </ContextMenuItem>
    </Fragment>
  ));

type MoreButtonProps = ActProps & { name: string; finalFocus: () => HTMLElement | boolean };

// The same actions for people without a right click: touch, keyboard, or a trackpad.
const MoreButton = ({ name, finalFocus, onAct }: MoreButtonProps) => (
  <Menu>
    <MenuTrigger
      render={
        <Button
          aria-label={`Actions for ${name}`}
          className="absolute end-0 top-0 text-muted-foreground"
          size="icon-xs"
          variant="ghost"
        />
      }
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="w-52" finalFocus={finalFocus}>
      <FileActions onAct={onAct} />
    </MenuPopup>
  </Menu>
);

type NameInputProps = { name: string; onDone: (name: string) => void; onLeave: () => void };

const NameInput = ({ name, onDone, onLeave }: NameInputProps) => {
  const save = (value: string) => onDone(value.trim() === '' ? name : value.trim());

  const finish = (event: KeyboardEvent<HTMLInputElement>) => {
    const next = { Enter: event.currentTarget.value, Escape: name }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    // The input has to be gone before the focus moves, or leaving it would save once more.
    flushSync(() => save(next));
    onLeave();
  };

  return (
    <Input
      aria-label={`New name for ${name}`}
      autoFocus
      defaultValue={name}
      onBlur={(event) => save(event.currentTarget.value)}
      onFocus={(event) => event.currentTarget.select()}
      onKeyDown={finish}
      size="sm"
    />
  );
};

type FileTileProps = {
  file: PaperFile;
  isRenaming: boolean;
  onAct: (id: Action) => void;
  onRename: (name: string) => void;
};

const FileTile = ({ file, isRenaming, onAct, onRename }: FileTileProps) => {
  const tile = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  const press = (event: KeyboardEvent) => {
    const action = actions.find(({ keys }) => keys === keysOf(event));
    if (action === undefined) return;
    event.preventDefault();
    onAct(action.id);
  };

  // After Rename the focus goes to the new input, not back to the file.
  const findInput = () => tile.current?.querySelector('input');

  return (
    <li className="relative rounded-xl has-data-popup-open:bg-muted" ref={tile}>
      <ContextMenu>
        <ContextMenuTrigger
          className={`select-none rounded-xl px-1 pt-3.5 has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-ring ${isRenaming ? 'pb-1' : 'pb-2'}`}
        >
          <button
            aria-label={file.name}
            className="flex w-full min-w-0 flex-col items-center gap-2 text-xs leading-4 outline-none"
            onClick={() => onAct('open')}
            onKeyDown={press}
            ref={button}
            type="button"
          >
            {file.photo ? <PhotoDrawing /> : <PaperDrawing {...file} />}
            {!isRenaming && <span className="max-w-full truncate">{file.name}</span>}
          </button>
        </ContextMenuTrigger>
        <ContextMenuPopup className="w-52" finalFocus={() => findInput() ?? button.current ?? true}>
          <FileActions onAct={onAct} />
        </ContextMenuPopup>
      </ContextMenu>
      {/* Outside the trigger area, so a right click in the field opens the menu of the browser. */}
      {isRenaming && (
        <div className="px-1 pb-2">
          <NameInput name={file.name} onDone={onRename} onLeave={() => button.current?.focus()} />
        </div>
      )}
      <MoreButton finalFocus={() => findInput() ?? true} name={file.name} onAct={onAct} />
    </li>
  );
};

const notes: Record<Exclude<Action, 'rename'>, (name: string) => string> = {
  open: (name) => `${name} is open`,
  copy: (name) => `Link to ${name} is copied`,
  download: (name) => `${name} is in your downloads`,
  delete: (name) => `${name} is deleted`,
};

export function ContextMenu12() {
  const [files, setFiles] = useState(firstFiles);
  const [renamed, setRenamed] = useState<string | null>(null);
  const [note, setNote] = useState('Right-click a file or press ⋯');

  const act = ({ id, name }: PaperFile, action: Action) => {
    setRenamed(action === 'rename' ? id : null);
    if (action === 'rename') return;
    setNote(notes[action](name));
    if (action === 'copy') navigator.clipboard.writeText(`https://example.com/files/${id}`);
    if (action === 'delete') setFiles(files.filter((file) => file.id !== id));
  };
  const rename = (id: string, name: string) => {
    setFiles(files.map((file) => (file.id === id ? { ...file, name } : file)));
    setRenamed(null);
  };

  return (
    <div className="flex w-full max-w-82 flex-col gap-3">
      <Card>
        <CardHeader className="border-b px-4 py-4">
          <CardTitle>Papers, PO-48213</CardTitle>
          <CardAction className="text-muted-foreground text-sm tabular-nums">
            {files.length} {files.length === 1 ? 'file' : 'files'}
          </CardAction>
        </CardHeader>
        <CardPanel className="p-3">
          <ul className="grid min-h-29 grid-cols-3 gap-1">
            {files.map((file) => (
              <FileTile
                file={file}
                isRenaming={renamed === file.id}
                key={file.id}
                onAct={(action) => act(file, action)}
                onRename={(name) => rename(file.id, name)}
              />
            ))}
          </ul>
        </CardPanel>
      </Card>
      <p aria-live="polite" className="text-center text-muted-foreground text-xs">
        {note}
      </p>
    </div>
  );
}
