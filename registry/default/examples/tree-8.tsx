'use client';

import { FolderIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { checkedOf, toggleChecked, Tree, TreeItem } from '@/registry/default/ui/tree';

const areas = [
  { name: 'Contracts', folders: ['Servers', 'Printers', 'Phones'] },
  { name: 'Orders', folders: ['Open orders', 'Old orders'] },
  { name: 'Plans', folders: ['Dublin', 'Leeds', 'Cork'] },
];

const everyFolder = areas.flatMap(({ folders }) => folders);
const firstChecked = ['Servers', 'Open orders', 'Old orders'];

export function Tree8() {
  const [checked, setChecked] = useState(firstChecked);
  const [saved, setSaved] = useState(firstChecked);
  const isSaved = everyFolder.every((one) => checked.includes(one) === saved.includes(one));
  const boxFor = (folders: string[]) => ({
    checked: checkedOf(folders, checked),
    onCheckedChange: () => setChecked(toggleChecked(folders, checked)),
  });

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>What Anton Klymko may see</CardTitle>
      </CardHeader>
      <CardPanel className="min-h-74 px-2 pb-2">
        <Tree aria-label="Folders" defaultOpen={['Contracts', 'Orders']}>
          {areas.map(({ name, folders }) => (
            <TreeItem
              icon={<FolderIcon />}
              key={name}
              label={name}
              value={name}
              {...boxFor(folders)}
            >
              {folders.map((folder) => (
                <TreeItem
                  icon={<FolderIcon />}
                  key={folder}
                  label={folder}
                  value={folder}
                  {...boxFor([folder])}
                />
              ))}
            </TreeItem>
          ))}
        </Tree>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite" className="flex-1 ps-3">
          {isSaved ? 'Saved' : `${checked.length} of ${everyFolder.length} folders`}
        </CardDescription>
        <Button disabled={isSaved} onClick={() => setSaved(checked)}>
          Save rights
        </Button>
      </CardFooter>
    </Card>
  );
}
