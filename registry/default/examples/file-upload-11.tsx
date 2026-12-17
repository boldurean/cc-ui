'use client';

import { useEffect, useState } from 'react';
import { fileSize } from '@/registry/default/lib/files';
import { Badge } from '@/registry/default/ui/badge';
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
  FileUploadItem,
  FileUploadItemContent,
  FileUploadItemIcon,
  FileUploadItemName,
  FileUploadItemNote,
  FileUploadItemProgress,
  FileUploadList,
} from '@/registry/default/ui/file-upload';

const size = 7_600_000_000;
const perSecond = 18_000_000;

const minutesLeft = (sent: number) => Math.ceil((size - sent) / perSecond / 60);

const stateOf = (sent: number, paused: boolean) => {
  if (sent >= size) return 'Done';
  return paused ? 'Paused' : `${minutesLeft(sent)} min left`;
};

export function FileUpload11() {
  const [sent, setSent] = useState(4_400_000_000);
  const [paused, setPaused] = useState(false);
  const done = sent >= size;
  const running = !paused && !done;

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setSent((all) => Math.min(size, all + perSecond)), 1000);
    return () => clearInterval(timer);
  }, [running]);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Server image</CardTitle>
        <CardDescription>You can leave this page, it goes on.</CardDescription>
        <CardAction>
          <Badge variant={done ? 'success' : 'info'}>{stateOf(sent, paused)}</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3 pb-3">
        <p className="flex items-baseline gap-2">
          <span className="font-bold text-4xl tabular-nums">
            {Math.round((sent / size) * 100)}%
          </span>
          <span className="text-muted-foreground text-sm">
            {fileSize(sent)} of {fileSize(size)}
          </span>
        </p>
        <FileUploadItemProgress
          aria-label="server-image-24.10.zip"
          className="*:data-[slot=progress-track]:h-2"
          max={size}
          value={sent}
        />
        <FileUploadList>
          <FileUploadItem>
            <FileUploadItemIcon name="server-image-24.10.zip" />
            <FileUploadItemContent>
              <FileUploadItemName>server-image-24.10.zip</FileUploadItemName>
              <FileUploadItemNote>
                If the line breaks, it goes on from the same place
              </FileUploadItemNote>
            </FileUploadItemContent>
          </FileUploadItem>
        </FileUploadList>
      </CardPanel>
      <CardFooter>
        <CardDescription>
          {running ? 'About 18 MB a second' : 'Nothing is sent now'}
        </CardDescription>
        <Button disabled={done} onClick={() => setPaused(!paused)} variant="outline">
          {paused ? 'Go on' : 'Pause'}
        </Button>
      </CardFooter>
    </Card>
  );
}
