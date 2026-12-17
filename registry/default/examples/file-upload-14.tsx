'use client';

import { DownloadIcon, EllipsisIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { fileSize } from '@/registry/default/lib/files';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  FileUpload,
  FileUploadArea,
  FileUploadItem,
  FileUploadItemContent,
  FileUploadItemIcon,
  FileUploadItemName,
  FileUploadItemNote,
  FileUploadList,
  FileUploadOverlay,
  FileUploadPapers,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/default/ui/menu';

type Entry = { id: string; name: string; size: number; by: string; file?: File };

const firstEntries: Entry[] = [
  {
    by: 'Fergal Coffey, 4 December',
    id: 'quote',
    name: 'Quote from Hartmann.pdf',
    size: 1_200_000,
  },
  { by: 'Vasilii Boldurean, 5 December', id: 'order', name: 'Order PO-48213.pdf', size: 640_000 },
  { by: 'Fergal Coffey, 5 December', id: 'parts', name: 'Parts list.xlsx', size: 86_000 },
  { by: 'Tim Collins, today at 09:12', id: 'boxes', name: 'Boxes on arrival.jpg', size: 2_100_000 },
  {
    by: 'Tim Collins, today at 09:14',
    id: 'note',
    name: 'Delivery note PO-48213.pdf',
    size: 840_000,
  },
];

const Row = ({ entry, onRemove }: { entry: Entry; onRemove: () => void }) => (
  <FileUploadItem>
    <FileUploadItemIcon file={entry.file} name={entry.name} />
    <FileUploadItemContent>
      <FileUploadItemName>{entry.name}</FileUploadItemName>
      <FileUploadItemNote>{entry.by}</FileUploadItemNote>
    </FileUploadItemContent>
    <Menu>
      <MenuTrigger
        render={
          <Button
            aria-label={`More for ${entry.name}`}
            className="-me-1.5"
            size="icon-sm"
            variant="ghost"
          />
        }
      >
        <EllipsisIcon />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuItem>Open</MenuItem>
        <MenuItem>Download</MenuItem>
        <MenuSeparator />
        <MenuItem onClick={onRemove} variant="destructive">
          Remove from the order
        </MenuItem>
      </MenuPopup>
    </Menu>
  </FileUploadItem>
);

export function FileUpload14() {
  const [entries, setEntries] = useState(firstEntries);
  const size = entries.reduce((sum, entry) => sum + entry.size, 0);

  const add = (files: File[]) =>
    setEntries((all) => [
      ...all,
      ...files.map((file) => ({
        by: 'You, just now',
        file,
        id: crypto.randomUUID(),
        name: file.name,
        size: file.size,
      })),
    ]);

  return (
    <FileUpload className="max-w-md" multiple onFilesAdd={add}>
      <FileUploadArea variant="bare">
        <Card>
          <CardHeader>
            <CardTitle>Files</CardTitle>
            <CardAction>
              <FileUploadTrigger icon={<PlusIcon />}>Add</FileUploadTrigger>
            </CardAction>
          </CardHeader>
          <CardPanel className="pb-3">
            <FileUploadList>
              {entries.map((entry) => (
                <Row
                  entry={entry}
                  key={entry.id}
                  onRemove={() => setEntries((all) => all.filter(({ id }) => id !== entry.id))}
                />
              ))}
            </FileUploadList>
          </CardPanel>
          <CardFooter>
            <CardDescription aria-live="polite">
              {entries.length} files, {fileSize(size)}
            </CardDescription>
            <Button icon={<DownloadIcon />} variant="outline">
              Download all
            </Button>
          </CardFooter>
        </Card>
        <FileUploadOverlay>
          <FileUploadPapers />
          <p className="font-semibold text-primary">Let go to add it to PO-48213</p>
        </FileUploadOverlay>
      </FileUploadArea>
    </FileUpload>
  );
}
