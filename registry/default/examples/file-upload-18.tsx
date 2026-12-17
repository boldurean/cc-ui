'use client';

import { useState } from 'react';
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
  FileUploadItemRemove,
  FileUploadList,
  FileUploadPapers,
  FileUploadTitle,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';

// Files that came together stay one line, however many they are.
type Batch = { id: string; name: string; count: number; size: number };

const firstBatches: Batch[] = [
  { count: 24, id: 'switch', name: 'switch-a4', size: 18_000_000 },
  { count: 1, id: 'power', name: 'power-supply-2.log', size: 4_400_000 },
];

const sizeOf = (files: readonly { size: number }[]) =>
  files.reduce((sum, { size }) => sum + size, 0);

const toBatch = (files: readonly File[]): Batch => ({
  count: files.length,
  id: crypto.randomUUID(),
  name: files.at(0)?.webkitRelativePath.split('/').at(0) || (files.at(0)?.name ?? ''),
  size: sizeOf(files),
});

const noteOf = ({ count, size }: Batch) =>
  count === 1 ? fileSize(size) : `${count} files, ${fileSize(size)}`;

export function FileUpload18() {
  const [batches, setBatches] = useState(firstBatches);
  const count = batches.reduce((sum, batch) => sum + batch.count, 0);

  const add = (files: File[]) => {
    if (files.length > 0) setBatches((all) => [...all, toBatch(files)]);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Logs for T-2041</CardTitle>
      </CardHeader>
      <CardPanel className="pb-3">
        <FileUpload accept=".log,.txt" folder onFilesAdd={add}>
          <FileUploadArea variant="compact">
            <FileUploadPapers />
            <FileUploadHeader>
              <FileUploadTitle over="Let go to add">Drop a whole folder</FileUploadTitle>
              <FileUploadDescription>We take the .log and .txt files</FileUploadDescription>
            </FileUploadHeader>
            <FileUploadTrigger>Choose folder</FileUploadTrigger>
          </FileUploadArea>
          <FileUploadList>
            {batches.map((batch) => (
              <FileUploadItem key={batch.id}>
                <FileUploadItemIcon name={batch.count === 1 ? batch.name : 'folder.log'} />
                <FileUploadItemContent>
                  <FileUploadItemName>{batch.name}</FileUploadItemName>
                  <FileUploadItemNote>{noteOf(batch)}</FileUploadItemNote>
                </FileUploadItemContent>
                <FileUploadItemRemove
                  aria-label={`Remove ${batch.name}`}
                  className="-me-1.5"
                  onClick={() => setBatches((all) => all.filter(({ id }) => id !== batch.id))}
                />
              </FileUploadItem>
            ))}
          </FileUploadList>
        </FileUpload>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {count} {count === 1 ? 'file' : 'files'}, {fileSize(sizeOf(batches))}
        </CardDescription>
        <Button disabled={count === 0}>Send to Northlink</Button>
      </CardFooter>
    </Card>
  );
}
