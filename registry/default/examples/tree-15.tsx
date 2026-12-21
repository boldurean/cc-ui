'use client';

import { EllipsisIcon, FolderIcon, PencilIcon, Trash2Icon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardDescription, CardFooter, CardPanel } from '@/registry/default/ui/card';
import { Input } from '@/registry/default/ui/input';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import { Tree, TreeAction, TreeItem } from '@/registry/default/ui/tree';

type Folder = { id: string; name: string; isIn: string };

const firstFolders: Folder[] = [
  { id: 'dublin', name: 'Dublin', isIn: '' },
  { id: 'a4', name: 'Rack A4', isIn: 'dublin' },
  { id: 'a5', name: 'Rack A5', isIn: 'dublin' },
  { id: 'leeds', name: 'Leeds', isIn: '' },
  { id: 'c1', name: 'Rack C1', isIn: 'leeds' },
];

type NameFieldProps = { name: string; onDone: (name: string) => void };

// Enter and a press somewhere else keep the new name. Escape keeps the old one.
const NameField = ({ name, onDone }: NameFieldProps) => {
  const [text, setText] = useState(name);
  const done = () => onDone(text.trim() === '' ? name : text.trim());
  return (
    <Input
      aria-label="Name of the folder"
      autoComplete="off"
      autoFocus
      className="-my-1 -ms-0.5 font-normal *:data-[slot=input]:px-1"
      onBlur={done}
      onChange={({ target }) => setText(target.value)}
      onFocus={({ target }) => target.select()}
      onKeyDown={({ key }) => {
        if (key === 'Enter') done();
        if (key === 'Escape') onDone(name);
      }}
      size="sm"
      value={text}
    />
  );
};

type ActionsProps = { name: string; onRename: () => void; onDelete: () => void };

const Actions = ({ name, onRename, onDelete }: ActionsProps) => (
  <Menu>
    <MenuTrigger render={<TreeAction aria-label={`Actions for ${name}`} />}>
      <EllipsisIcon />
    </MenuTrigger>
    <MenuPopup align="end" finalFocus={false}>
      <MenuItem onClick={onRename}>
        <PencilIcon />
        Rename
      </MenuItem>
      <MenuItem onClick={onDelete} variant="destructive">
        <Trash2Icon />
        Delete
      </MenuItem>
    </MenuPopup>
  </Menu>
);

export function Tree15() {
  const [folders, setFolders] = useState(firstFolders);
  const [before, setBefore] = useState<Folder[]>();
  const [renamed, setRenamed] = useState('');

  const rename = (id: string, name: string) => {
    setFolders(folders.map((one) => (one.id === id ? { ...one, name } : one)));
    setRenamed('');
  };
  const remove = (id: string) => {
    setBefore(folders);
    setFolders(folders.filter((one) => one.id !== id && one.isIn !== id));
  };
  const undo = () => {
    setFolders(before ?? folders);
    setBefore(undefined);
  };

  const itemsIn = (isIn: string) =>
    folders
      .filter((one) => one.isIn === isIn)
      .map(({ id, name }) => {
        const inside = isIn === '' ? itemsIn(id) : [];
        return (
          <TreeItem
            end={
              <Actions name={name} onDelete={() => remove(id)} onRename={() => setRenamed(id)} />
            }
            icon={<FolderIcon />}
            key={id}
            label={
              renamed === id ? <NameField name={name} onDone={(next) => rename(id, next)} /> : name
            }
            value={id}
          >
            {inside.length > 0 && inside}
          </TreeItem>
        );
      });

  return (
    <Card className="w-full max-w-sm">
      <CardPanel className="min-h-64 p-2">
        <Tree aria-label="Folders" defaultOpen={['dublin', 'leeds']} defaultValue="a4">
          {itemsIn('')}
        </Tree>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite" className="flex-1 ps-3">
          {before === undefined ? 'The three dots change a folder' : 'Folder deleted'}
        </CardDescription>
        <Button disabled={before === undefined} onClick={undo} variant="outline">
          Undo
        </Button>
      </CardFooter>
    </Card>
  );
}
