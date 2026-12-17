'use client';

import { useState } from 'react';
import { fileSize, type RefusedFile } from '@/registry/default/lib/files';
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
  FileUploadItemRemove,
  FileUploadList,
  FileUploadPapers,
  FileUploadTitle,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';

type Entry = { id: string; name: string; size: number; file?: File; problem?: string };

const firstEntries: Entry[] = [
  { id: 'boxes', name: 'Boxes on arrival.jpg', size: 2_100_000 },
  { id: 'dent', name: 'Dent on box 3.jpg', size: 3_400_000 },
  {
    id: 'walk',
    name: 'Walk around.mov',
    problem: 'A video does not fit here. Take a photo.',
    size: 48_000_000,
  },
  {
    id: 'label',
    name: 'Label, box 3.png',
    problem: '14 MB is too much. 10 MB is the most.',
    size: 14_000_000,
  },
];

const problemOf = ({ file, reason }: RefusedFile) =>
  ({
    count: 'Six photos are the most.',
    folder: 'Open the folder and take the photos.',
    size: `${fileSize(file.size)} is too much. 10 MB is the most.`,
    type: 'Only photos fit here.',
  })[reason];

const toEntry = (file: File, problem?: string): Entry => ({
  file,
  id: crypto.randomUUID(),
  name: file.name,
  problem,
  size: file.size,
});

const isGood = ({ problem }: Entry) => problem === undefined;

const Row = ({ entry, onRemove }: { entry: Entry; onRemove: () => void }) => {
  const { file, name, problem, size } = entry;
  return (
    <FileUploadItem state={problem ? 'failed' : undefined}>
      <FileUploadItemIcon file={file} name={name} />
      <FileUploadItemContent>
        <FileUploadItemName>{name}</FileUploadItemName>
        <FileUploadItemNote>{problem ?? fileSize(size)}</FileUploadItemNote>
      </FileUploadItemContent>
      <FileUploadItemRemove aria-label={`Remove ${name}`} className="-me-1.5" onClick={onRemove} />
    </FileUploadItem>
  );
};

export function FileUpload7() {
  const [entries, setEntries] = useState(firstEntries);
  const good = entries.filter(isGood).length;

  const add = (files: File[], refused: RefusedFile[]) =>
    setEntries((all) => [
      ...all,
      ...files.map((file) => toEntry(file)),
      ...refused.map((one) => toEntry(one.file, problemOf(one))),
    ]);

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Photos of the delivery</CardTitle>
      </CardHeader>
      <CardPanel className="pb-3">
        <FileUpload
          accept="image/*"
          maxFiles={6 - good}
          maxSize={10_000_000}
          multiple
          onFilesAdd={add}
        >
          <FileUploadArea>
            <FileUploadPapers />
            <FileUploadHeader>
              <FileUploadTitle over="Let go to add">Drop photos here</FileUploadTitle>
              <FileUploadDescription>JPG or PNG, up to 10 MB each</FileUploadDescription>
            </FileUploadHeader>
            <FileUploadTrigger>Choose photos</FileUploadTrigger>
          </FileUploadArea>
          <FileUploadList>
            {entries.map((entry) => (
              <Row
                entry={entry}
                key={entry.id}
                onRemove={() => setEntries((all) => all.filter(({ id }) => id !== entry.id))}
              />
            ))}
          </FileUploadList>
        </FileUpload>
      </CardPanel>
      <CardFooter className="@max-xs:flex-wrap @max-xs:*:data-[slot=button]:flex-1">
        <CardDescription aria-live="polite" className="@max-xs:basis-full!">
          {good} {good === 1 ? 'photo' : 'photos'} of 6
        </CardDescription>
        <Button onClick={() => setEntries((all) => all.filter(isGood))} variant="outline">
          Clear the rest
        </Button>
        <Button disabled={good === 0}>Save photos</Button>
      </CardFooter>
    </Card>
  );
}
