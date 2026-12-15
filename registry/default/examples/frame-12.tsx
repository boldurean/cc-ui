'use client';

import { FileIcon, ImageIcon, PlusIcon, UploadIcon } from 'lucide-react';
import { type ChangeEvent, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Progress } from '@/registry/default/ui/progress';

const icons = { document: FileIcon, picture: ImageIcon };

type OrderFile = { name: string; kind: keyof typeof icons; kilobytes: number };

const firstFiles: OrderFile[] = [
  { name: 'Invoice INV-2041.pdf', kind: 'document', kilobytes: 184 },
  { name: 'Packing list.pdf', kind: 'document', kilobytes: 96 },
  { name: 'Data sheet PC-204.pdf', kind: 'document', kilobytes: 2400 },
  { name: 'Pallet at the dock.jpg', kind: 'picture', kilobytes: 3100 },
];

const size = (kilobytes: number) =>
  kilobytes < 1000 ? `${kilobytes} KB` : `${(kilobytes / 1000).toFixed(1)} MB`;

const toOrderFile = (file: File): OrderFile => ({
  name: file.name,
  kind: file.type.startsWith('image/') ? 'picture' : 'document',
  kilobytes: Math.ceil(file.size / 1000),
});

// A file with a name that is already in the list stays out, so names can be keys.
const addNew = (files: OrderFile[], more: OrderFile[]) => [
  ...files,
  ...more.filter(({ name }) => files.every((file) => file.name !== name)),
];

const rowClass = 'flex min-h-12 items-center gap-3 border-t px-4 text-sm first:border-t-0';
const iconClass = 'size-4 shrink-0 text-muted-foreground';

const FileRow = ({ name, kind, kilobytes }: OrderFile) => {
  const Icon = icons[kind];

  return (
    <li className={rowClass}>
      <Icon aria-hidden="true" className={iconClass} />
      <p className="min-w-0 flex-1 truncate font-medium">{name}</p>
      <p className="text-muted-foreground tabular-nums">{size(kilobytes)}</p>
    </li>
  );
};

const UploadRow = () => (
  <li className={rowClass}>
    <UploadIcon aria-hidden="true" className={iconClass} />
    <p className="min-w-0 flex-1 truncate font-medium">Damage report.pdf</p>
    <Progress aria-label="Damage report.pdf" className="@max-sm:hidden w-24" value={60} />
    <p className="text-muted-foreground tabular-nums">1.2 of 2 MB</p>
  </li>
);

export function Frame12() {
  const [files, setFiles] = useState(firstFiles);
  const picker = useRef<HTMLInputElement>(null);
  const total = files.reduce((sum, { kilobytes }) => sum + kilobytes, 0);

  const addPicked = ({ currentTarget }: ChangeEvent<HTMLInputElement>) =>
    setFiles(addNew(files, Array.from(currentTarget.files ?? [], toOrderFile)));

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between ps-4 pe-2 py-0">
        <FrameTitle>Files, PO-48213</FrameTitle>
        <Button onClick={() => picker.current?.click()} size="sm" variant="outline">
          <PlusIcon aria-hidden="true" />
          Add file
        </Button>
        <input
          aria-label="Add file"
          hidden
          multiple
          onChange={addPicked}
          ref={picker}
          type="file"
        />
      </FrameHeader>
      <FramePanel className="p-0">
        <ul>
          {files.map((file) => (
            <FileRow key={file.name} {...file} />
          ))}
          <UploadRow />
        </ul>
      </FramePanel>
      <FrameFooter className="flex justify-between px-4 py-3 text-muted-foreground text-sm">
        <p aria-live="polite">{files.length} files, 1 on its way</p>
        <p className="tabular-nums">{size(total)}</p>
      </FrameFooter>
    </Frame>
  );
}
