'use client';

import { useEffect, useState } from 'react';
import { fileSize } from '@/registry/default/lib/files';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  FileUpload,
  FileUploadArea,
  FileUploadDescription,
  FileUploadHeader,
  FileUploadItem,
  FileUploadItemContent,
  FileUploadItemIcon,
  FileUploadItemName,
  FileUploadItemNote,
  FileUploadItemProgress,
  FileUploadItemRemove,
  FileUploadList,
  FileUploadPapers,
  FileUploadTitle,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';

type Entry = { id: string; name: string; size: number; sent: number; file?: File };

const firstEntries: Entry[] = [
  { id: 'quote', name: 'Quote from Hartmann.pdf', size: 1_200_000, sent: 1_200_000 },
  { id: 'parts', name: 'Parts list.xlsx', size: 86_000, sent: 86_000 },
  { id: 'front', name: 'Rack A4, front.jpg', size: 3_800_000, sent: 2_400_000 },
  { id: 'back', name: 'Rack A4, back.jpg', size: 3_200_000, sent: 0 },
];

const isSent = ({ sent, size }: Entry) => sent >= size;

// One file at a time: the first one that is not in yet.
const sendMore = (entries: Entry[]) => {
  const next = entries.find((entry) => !isSent(entry));
  return entries.map((entry) =>
    entry === next ? { ...entry, sent: Math.min(entry.size, entry.sent + 200_000) } : entry
  );
};

const toEntry = (file: File): Entry => ({
  file,
  id: crypto.randomUUID(),
  name: file.name,
  sent: 0,
  size: file.size,
});

type RowProps = { entry: Entry; sending: boolean; onRemove: () => void };

const noteOf = ({ entry, sending }: Omit<RowProps, 'onRemove'>) => {
  if (isSent(entry)) return fileSize(entry.size);
  return sending ? `${fileSize(entry.sent)} of ${fileSize(entry.size)}` : 'Waiting';
};

const Row = ({ entry, sending, onRemove }: RowProps) => {
  const { file, name, sent, size } = entry;
  const waiting = !sending && !isSent(entry);

  return (
    <FileUploadItem state={waiting ? 'waiting' : undefined}>
      <FileUploadItemIcon file={file} name={name} />
      <FileUploadItemContent>
        <div className="flex items-center gap-2">
          <FileUploadItemName>{name}</FileUploadItemName>
          {sending && (
            <span className="font-medium text-xs tabular-nums">
              {Math.round((sent / size) * 100)}%
            </span>
          )}
        </div>
        {sending && <FileUploadItemProgress aria-label={name} max={size} value={sent} />}
        <FileUploadItemNote>{noteOf({ entry, sending })}</FileUploadItemNote>
      </FileUploadItemContent>
      <FileUploadItemRemove aria-label={`Remove ${name}`} className="-me-1.5" onClick={onRemove} />
    </FileUploadItem>
  );
};

export function FileUpload6() {
  const [entries, setEntries] = useState(firstEntries);
  const current = entries.find((entry) => !isSent(entry));
  const busy = current !== undefined;

  // Stands in for your server.
  useEffect(() => {
    if (!busy) return undefined;
    const timer = setInterval(() => setEntries(sendMore), 400);
    return () => clearInterval(timer);
  }, [busy]);

  const remove = (id: string) => setEntries((all) => all.filter((entry) => entry.id !== id));

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Files for PO-48213</CardTitle>
      </CardHeader>
      <CardPanel className="pb-3">
        <FileUpload
          multiple
          onFilesAdd={(files) => setEntries((all) => [...all, ...files.map(toEntry)])}
        >
          <FileUploadArea>
            <FileUploadPapers />
            <FileUploadHeader>
              <FileUploadTitle over="Let go to add">Drop files here</FileUploadTitle>
              <FileUploadDescription>Quotes, lists and photos</FileUploadDescription>
            </FileUploadHeader>
            <FileUploadTrigger>Choose files</FileUploadTrigger>
          </FileUploadArea>
          <FileUploadList>
            {entries.map((entry) => (
              <Row
                entry={entry}
                key={entry.id}
                onRemove={() => remove(entry.id)}
                sending={entry === current}
              />
            ))}
          </FileUploadList>
        </FileUpload>
      </CardPanel>
      <CardFooter className="@max-xs:flex-wrap @max-xs:*:data-[slot=button]:flex-1">
        <CardDescription aria-live="polite" className="@max-xs:basis-full!">
          {entries.filter(isSent).length} of {entries.length} are in
        </CardDescription>
        <Button onClick={() => setEntries([])} variant="outline">
          Cancel
        </Button>
        <Button disabled={busy || entries.length === 0}>Add to the order</Button>
      </CardFooter>
    </Card>
  );
}
