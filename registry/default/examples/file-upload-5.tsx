'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  FileUpload,
  FileUploadItem,
  FileUploadItemContent,
  FileUploadItemIcon,
  FileUploadItemName,
  FileUploadItemNote,
  FileUploadItemProgress,
  FileUploadList,
} from '@/registry/default/ui/file-upload';
import { cn } from 'cn';

const name = 'Delivery note PO-48213.pdf';

const notes = {
  failed: 'The connection broke at 64%',
  sending: 'Goes on from where it stopped',
  sent: '840 KB, sent',
};

export function FileUpload5() {
  const [sent, setSent] = useState(64);
  const [failed, setFailed] = useState(true);
  const sending = !failed && sent < 100;
  const state = failed ? 'failed' : 'sending';

  useEffect(() => {
    if (!sending) return undefined;
    const timer = setInterval(() => setSent((share) => Math.min(100, share + 4)), 200);
    return () => clearInterval(timer);
  }, [sending]);

  return (
    <Field className="w-full max-w-md" invalid={failed}>
      <FieldLabel>Delivery note</FieldLabel>
      <FileUpload>
        <FileUploadList
          className={cn('rounded-xl border border-input px-3', failed && 'border-destructive/56')}
        >
          <FileUploadItem state={sent === 100 ? undefined : state}>
            <FileUploadItemIcon name={name} />
            <FileUploadItemContent>
              <FileUploadItemName>{name}</FileUploadItemName>
              {sending && <FileUploadItemProgress aria-label={name} value={sent} />}
              <FileUploadItemNote aria-live="polite">
                {sent === 100 ? notes.sent : notes[state]}
              </FileUploadItemNote>
            </FileUploadItemContent>
            {failed && (
              <Button onClick={() => setFailed(false)} size="sm" variant="outline">
                Try again
              </Button>
            )}
          </FileUploadItem>
        </FileUploadList>
      </FileUpload>
    </Field>
  );
}
