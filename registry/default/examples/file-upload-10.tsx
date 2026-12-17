'use client';

import { FileTextIcon, PaperclipIcon, XIcon } from 'lucide-react';
import { type ClipboardEvent, useState } from 'react';
import { fileSize } from '@/registry/default/lib/files';
import { Button } from '@/registry/default/ui/button';
import { Card, CardDescription, CardFooter, CardPanel } from '@/registry/default/ui/card';
import {
  FileUpload,
  FileUploadArea,
  FileUploadOverlay,
  FileUploadPapers,
  FileUploadTrigger,
  useFileUpload,
} from '@/registry/default/ui/file-upload';
import { Textarea } from '@/registry/default/ui/textarea';

type Attachment = { id: string; name: string; size: number };

const firstFiles: Attachment[] = [
  { id: 'log', name: 'switch-a4.log', size: 1_200_000 },
  { id: 'photo', name: 'Back.jpg', size: 3_400_000 },
];

const firstText =
  'The switch restarts every night at 02:10. I added the log and a photo of the back, please look at the second power supply first.';

// A screenshot comes from the clipboard, so pasting one adds it like any other file.
const ReplyText = () => {
  const { take } = useFileUpload();

  const paste = (event: ClipboardEvent) => {
    const files = [...event.clipboardData.files];
    if (files.length === 0) return;
    event.preventDefault();
    take(files);
  };

  return (
    <Textarea
      aria-label="Your reply"
      className="min-h-24 border-0 bg-transparent shadow-none before:hidden has-focus-visible:ring-0 dark:bg-transparent [&_textarea]:resize-none [&_textarea]:p-0"
      defaultValue={firstText}
      onPaste={paste}
    />
  );
};

const Chip = ({ file, onRemove }: { file: Attachment; onRemove: () => void }) => (
  <li className="flex h-8 min-w-0 items-center gap-1.5 rounded-md bg-muted ps-2 pe-0.5 text-sm">
    <FileTextIcon aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
    <span className="truncate font-medium">{file.name}</span>
    <span className="shrink-0 text-muted-foreground">{fileSize(file.size)}</span>
    <Button aria-label={`Remove ${file.name}`} onClick={onRemove} size="icon-xs" variant="ghost">
      <XIcon />
    </Button>
  </li>
);

export function FileUpload10() {
  const [files, setFiles] = useState(firstFiles);
  const size = files.reduce((sum, file) => sum + file.size, 0);

  const add = (added: File[]) =>
    setFiles((all) => [
      ...all,
      ...added.map((file) => ({ id: crypto.randomUUID(), name: file.name, size: file.size })),
    ]);

  return (
    <FileUpload className="max-w-md" multiple onFilesAdd={add}>
      <FileUploadArea variant="bare">
        <Card>
          <CardPanel className="flex flex-col gap-3">
            <ReplyText />
            {files.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {files.map((file) => (
                  <Chip
                    file={file}
                    key={file.id}
                    onRemove={() => setFiles((all) => all.filter(({ id }) => id !== file.id))}
                  />
                ))}
              </ul>
            )}
          </CardPanel>
          <CardFooter>
            <FileUploadTrigger aria-label="Add files" size="icon" variant="ghost">
              <PaperclipIcon />
            </FileUploadTrigger>
            <CardDescription aria-live="polite" className="px-0">
              {files.length === 0
                ? 'Drop or paste a file'
                : `${files.length} files, ${fileSize(size)}`}
            </CardDescription>
            <Button>Reply</Button>
          </CardFooter>
        </Card>
        <FileUploadOverlay>
          <FileUploadPapers />
          <p className="font-semibold text-primary">Let go to add it to your reply</p>
        </FileUploadOverlay>
      </FileUploadArea>
    </FileUpload>
  );
}
