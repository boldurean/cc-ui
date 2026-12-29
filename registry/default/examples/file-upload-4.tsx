'use client';

import { useState } from 'react';
import { fileSize } from '@/registry/default/lib/files';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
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

type Note = Pick<File, 'name' | 'size'>;

const firstNote: Note = { name: 'Delivery note PO-48213.pdf', size: 840_000 };

const NoteFile = ({ note, onRemove }: { note: Note; onRemove: () => void }) => (
  <FileUploadList className="rounded-xl border border-input px-3">
    <FileUploadItem>
      <FileUploadItemIcon name={note.name} />
      <FileUploadItemContent>
        <FileUploadItemName>{note.name}</FileUploadItemName>
        <FileUploadItemNote>{fileSize(note.size)}</FileUploadItemNote>
      </FileUploadItemContent>
      <FileUploadTrigger autoFocus={note !== firstNote}>Replace</FileUploadTrigger>
      <FileUploadItemRemove
        aria-label={`Remove ${note.name}`}
        className="-ms-1"
        onClick={onRemove}
      />
    </FileUploadItem>
  </FileUploadList>
);

const NoteArea = ({ isBack }: { isBack: boolean }) => (
  <FileUploadArea variant="compact">
    <FileUploadPapers />
    <FileUploadHeader>
      <FileUploadTitle over="Let go to add">Drop the note here</FileUploadTitle>
      <FileUploadDescription>PDF or photo, up to 10 MB</FileUploadDescription>
    </FileUploadHeader>
    <FileUploadTrigger autoFocus={isBack}>Choose file</FileUploadTrigger>
  </FileUploadArea>
);

export function FileUpload4() {
  const [note, setNote] = useState<Note | null | undefined>(firstNote);

  return (
    <Field className="w-full max-w-md">
      <FieldLabel>Delivery note</FieldLabel>
      <FileUpload
        accept=".pdf,image/*"
        maxSize={10_000_000}
        onFilesAdd={([file]) => setNote(file ?? note)}
      >
        {note ? (
          <NoteFile note={note} onRemove={() => setNote(null)} />
        ) : (
          <NoteArea isBack={note === null} />
        )}
      </FileUpload>
      <FieldDescription>The signed page is enough</FieldDescription>
    </Field>
  );
}
