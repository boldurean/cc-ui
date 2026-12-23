'use client';

import { AnimatePresence, motion } from 'motion/react';
import { type Ref, useState } from 'react';
import { fileSize } from '@/registry/default/lib/files';
import { useRowMotion } from '@/registry/default/lib/motion';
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
  FileUploadTitle,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';

type Entry = { id: string; name: string; size: number };
type FileRowProps = { entry: Entry; onRemove: () => void; ref?: Ref<HTMLLIElement> };

const sent: Entry[] = [
  { id: 'plan', name: 'Rack plan, hall 1.pdf', size: 2_400_000 },
  { id: 'cables', name: 'Cable list.xlsx', size: 180_000 },
  { id: 'photos', name: 'Switch photos.zip', size: 14_000_000 },
];

const entryOf = ({ name, size }: File): Entry => ({ id: crypto.randomUUID(), name, size });

// A row of your own passes the ref on, so the list can take the row out while it fades.
const FileRow = ({ entry: { name, size }, onRemove, ref }: FileRowProps) => {
  const row = useRowMotion();

  return (
    <FileUploadItem ref={ref} render={<motion.li {...row} />}>
      <FileUploadItemIcon name={name} />
      <FileUploadItemContent>
        <FileUploadItemName>{name}</FileUploadItemName>
        <FileUploadItemNote>{fileSize(size)}</FileUploadItemNote>
      </FileUploadItemContent>
      <FileUploadItemRemove aria-label={`Remove ${name}`} onClick={onRemove} />
    </FileUploadItem>
  );
};

export function Motion2() {
  const [entries, setEntries] = useState(sent);

  return (
    <FileUpload
      className="max-w-md"
      multiple
      onFilesAdd={(files) => setEntries([...files.map(entryOf), ...entries])}
    >
      <FileUploadArea variant="compact">
        <FileUploadHeader>
          <FileUploadTitle>Files for the technician</FileUploadTitle>
          <FileUploadDescription>Drop them here, or choose them</FileUploadDescription>
        </FileUploadHeader>
        <FileUploadTrigger>Choose files</FileUploadTrigger>
      </FileUploadArea>
      <FileUploadList aria-label="Files" className="relative">
        <AnimatePresence initial={false} mode="popLayout">
          {entries.map((entry) => (
            <FileRow
              entry={entry}
              key={entry.id}
              onRemove={() => setEntries(entries.filter(({ id }) => id !== entry.id))}
            />
          ))}
        </AnimatePresence>
      </FileUploadList>
    </FileUpload>
  );
}
