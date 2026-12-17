'use client';

import { useEffect, useState } from 'react';
import { fileSize, type RefusedFile } from '@/registry/default/lib/files';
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

type Entry = { id: string; file: File; sent: number; problem?: string };

const problems = {
  count: 'Five files are the most',
  folder: 'Open the folder and take the files',
  size: 'This file is over 10 MB',
  type: 'This is not a PDF or a photo',
};

const entryOf = (file: File, problem?: string): Entry => ({
  file,
  id: crypto.randomUUID(),
  problem,
  sent: 0,
});

const isOnItsWay = ({ problem, sent }: Entry) => problem === undefined && sent < 100;
const step = (entry: Entry) =>
  isOnItsWay(entry) ? { ...entry, sent: Math.min(100, entry.sent + 8) } : entry;

const stateOf = (entry: Entry) => {
  if (entry.problem) return 'failed';
  return isOnItsWay(entry) ? 'sending' : undefined;
};

const FileRow = ({ entry, onRemove }: { entry: Entry; onRemove: () => void }) => {
  const { file, problem, sent } = entry;
  return (
    <FileUploadItem state={stateOf(entry)}>
      <FileUploadItemIcon file={file} name={file.name} />
      <FileUploadItemContent>
        <FileUploadItemName>{file.name}</FileUploadItemName>
        {isOnItsWay(entry) && <FileUploadItemProgress aria-label={file.name} value={sent} />}
        <FileUploadItemNote>{problem ?? fileSize(file.size)}</FileUploadItemNote>
      </FileUploadItemContent>
      <FileUploadItemRemove aria-label={`Remove ${file.name}`} onClick={onRemove} />
    </FileUploadItem>
  );
};

export function FileUpload1() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const busy = entries.some(isOnItsWay);

  // Stands in for your server. Put your own request here and write its progress into `sent`.
  useEffect(() => {
    if (!busy) return;
    const timer = setInterval(() => setEntries((all) => all.map(step)), 160);
    return () => clearInterval(timer);
  }, [busy]);

  const add = (files: File[], refused: RefusedFile[]) =>
    setEntries((all) => [
      ...all,
      ...files.map((file) => entryOf(file)),
      ...refused.map(({ file, reason }) => entryOf(file, problems[reason])),
    ]);

  const remove = (id: string) => setEntries((all) => all.filter((entry) => entry.id !== id));

  return (
    <FileUpload
      accept=".pdf,image/*"
      className="max-w-md"
      maxFiles={5 - entries.filter(({ problem }) => problem === undefined).length}
      maxSize={10_000_000}
      multiple
      onFilesAdd={add}
    >
      <FileUploadArea>
        <FileUploadPapers />
        <FileUploadHeader>
          <FileUploadTitle over="Let go to add">Drop files here</FileUploadTitle>
          <FileUploadDescription>PDF or photo, up to 10 MB each</FileUploadDescription>
        </FileUploadHeader>
        <FileUploadTrigger>Choose files</FileUploadTrigger>
      </FileUploadArea>
      {entries.length > 0 && (
        <FileUploadList>
          {entries.map((entry) => (
            <FileRow entry={entry} key={entry.id} onRemove={() => remove(entry.id)} />
          ))}
        </FileUploadList>
      )}
    </FileUpload>
  );
}
