'use client';

import { FolderIcon, FolderPlusIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Tree, TreeItem, TreeNote } from '@/registry/default/ui/tree';

type Folder = { id: string; name: string; isIn: string };

const firstFolders: Folder[] = [
  { id: 'contracts', name: 'Contracts', isIn: '' },
  { id: 'servers', name: 'Servers', isIn: 'contracts' },
  { id: 'phones', name: 'Phones', isIn: 'contracts' },
  { id: 'plans', name: 'Plans', isIn: '' },
];

export function Tree16() {
  const [folders, setFolders] = useState(firstFolders);
  const [open, setOpen] = useState(['contracts', 'plans']);
  const [value, setValue] = useState('plans');
  const picked = folders.find(({ id }) => id === value);

  const add = () => {
    const id = `new-${folders.length}`;
    const count = folders.filter(({ isIn }) => isIn === value).length;
    setFolders([...folders, { id, name: `New folder ${count + 1}`, isIn: value }]);
    setOpen([...new Set([...open, value])]);
  };

  const itemsIn = (isIn: string): React.ReactNode => {
    const inside = folders.filter((one) => one.isIn === isIn);
    if (inside.length === 0) return <TreeNote>Empty</TreeNote>;
    return inside.map(({ id, name }) => (
      <TreeItem icon={<FolderIcon />} key={id} label={name} value={id}>
        {itemsIn(id)}
      </TreeItem>
    ));
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Folders</CardTitle>
        <CardAction>
          <Button onClick={add} variant="outline">
            <FolderPlusIcon />
            New in {picked?.name}
          </Button>
        </CardAction>
      </CardHeader>
      <CardPanel className="min-h-64 px-2 pb-2">
        <Tree
          aria-label="Folders"
          onOpenChange={setOpen}
          onValueChange={setValue}
          open={open}
          value={value}
        >
          {itemsIn('')}
        </Tree>
      </CardPanel>
    </Card>
  );
}
