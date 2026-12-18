'use client';

import { FileTextIcon, FolderIcon } from 'lucide-react';
import { useState } from 'react';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

const folders = [
  { name: 'Laptops', files: ['Order a laptop', 'Set up a laptop', 'Give it back'] },
  { name: 'Network', files: ['VPN at home', 'Wi-Fi for guests'] },
  { name: 'Server room', files: ['Swap a disk', 'Open a rack'] },
];

const isFile = (value: string) => folders.some(({ files }) => files.includes(value));

export function Tree4() {
  const [file, setFile] = useState('VPN at home');

  return (
    <Card className="w-full max-w-xs">
      <CardPanel className="min-h-80 p-2">
        <Tree
          aria-label="Guides"
          canPick={isFile}
          defaultOpen={['Laptops', 'Network']}
          onValueChange={setFile}
          value={file}
        >
          {folders.map(({ name, files }) => (
            <TreeItem icon={<FolderIcon />} key={name} label={name} value={name}>
              {files.map((one) => (
                <TreeItem icon={<FileTextIcon />} key={one} label={one} value={one} />
              ))}
            </TreeItem>
          ))}
        </Tree>
      </CardPanel>
    </Card>
  );
}
