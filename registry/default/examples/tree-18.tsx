'use client';

import { FileTextIcon, FolderIcon } from 'lucide-react';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

const marks = {
  new: { sign: '+', word: 'New', className: 'text-success-foreground' },
  changed: { sign: '~', word: 'Changed', className: 'text-warning-foreground' },
  gone: { sign: '–', word: 'Gone', className: 'text-destructive-foreground' },
};

const folders = [
  {
    name: 'config',
    files: [
      { name: 'network.yaml', change: 'changed' },
      { name: 'users.yaml', change: 'changed' },
    ],
  },
  {
    name: 'certificates',
    files: [
      { name: 'mail-2027.pem', change: 'new' },
      { name: 'mail-2026.pem', change: 'gone' },
    ],
  },
  { name: 'scripts', files: [{ name: 'clean-logs.sh', change: 'new' }] },
] as const;

const Mark = ({ change }: { change: keyof typeof marks }) => {
  const { sign, word, className } = marks[change];
  return (
    <span className={`w-4 text-center font-mono font-semibold text-sm ${className}`}>
      <span aria-hidden="true">{sign}</span>
      <span className="sr-only">{word}</span>
    </span>
  );
};

export function Tree18() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Since the last backup</CardTitle>
        <CardDescription>5 files on SR-118</CardDescription>
      </CardHeader>
      <CardPanel className="min-h-84 px-2 pb-2">
        <Tree
          aria-label="Changed files"
          canPick={() => false}
          defaultOpen={folders.map(({ name }) => name)}
        >
          {folders.map(({ name, files }) => (
            <TreeItem end={files.length} icon={<FolderIcon />} key={name} label={name} value={name}>
              {files.map((file) => (
                <TreeItem
                  end={<Mark change={file.change} />}
                  icon={<FileTextIcon />}
                  key={file.name}
                  label={file.name}
                  value={file.name}
                />
              ))}
            </TreeItem>
          ))}
        </Tree>
      </CardPanel>
    </Card>
  );
}
