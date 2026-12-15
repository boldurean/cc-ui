'use client';

import { BoxIcon, CheckIcon, ImageIcon, ScanBarcodeIcon, TruckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
} from '@/registry/default/ui/progress';

// Sizes are in tenths of a megabyte, so the sums stay exact.
const photos = [
  { name: 'server-box.jpg', size: 24, icon: BoxIcon },
  { name: 'bent-rail.jpg', size: 18, icon: ImageIcon },
  { name: 'serial-number.jpg', size: 31, icon: ScanBarcodeIcon },
  { name: 'truck-door.jpg', size: 26, icon: TruckIcon },
];

type Photo = (typeof photos)[number];
type Upload = { sent: Record<string, number>; queue: string[]; dropped: string[] };

const atStart: Upload = {
  sent: { 'server-box.jpg': 24, 'serial-number.jpg': 19 },
  queue: ['serial-number.jpg', 'truck-door.jpg'],
  dropped: ['bent-rail.jpg'],
};

const megabytes = (tenths: number) => (tenths / 10).toFixed(1);
const sentOf = ({ name }: Photo, { sent }: Upload) => sent[name] ?? 0;
const unsent = (upload: Upload) => photos.filter((photo) => sentOf(photo, upload) < photo.size);

const stateOf = (photo: Photo, upload: Upload) => {
  if (sentOf(photo, upload) === photo.size) return 'done';
  if (upload.dropped.includes(photo.name)) return 'dropped';
  if (upload.queue.at(0) === photo.name) return 'sending';
  return upload.queue.includes(photo.name) ? 'waiting' : 'stopped';
};

const sendMore = (upload: Upload): Upload => {
  const photo = photos.find(({ name }) => name === upload.queue.at(0));
  if (photo === undefined) return upload;
  const sent = Math.min(photo.size, sentOf(photo, upload) + 2);
  return {
    ...upload,
    sent: { ...upload.sent, [photo.name]: sent },
    queue: sent === photo.size ? upload.queue.slice(1) : upload.queue,
  };
};

const retry =
  (name: string) =>
  (upload: Upload): Upload => ({
    ...upload,
    queue: [...upload.queue, name],
    dropped: upload.dropped.filter((other) => other !== name),
  });

const cancel = (upload: Upload): Upload => ({ ...upload, queue: [] });
const sendRest = (upload: Upload): Upload => ({
  ...upload,
  queue: unsent(upload).map(({ name }) => name),
  dropped: [],
});

const actionOf = (upload: Upload) => {
  if (upload.queue.length > 0) return 'Cancel';
  return unsent(upload).length > 0 ? 'Send the rest' : 'Done';
};

type PhotoProps = { photo: Photo; upload: Upload };
type RowProps = PhotoProps & { onRetry: () => void };

const PhotoName = ({ photo, upload }: PhotoProps) => {
  const state = stateOf(photo, upload);
  const sent = sentOf(photo, upload);

  return state === 'sending' ? (
    <Progress
      aria-valuetext={`${megabytes(sent)} of ${megabytes(photo.size)} MB`}
      className="me-3 min-w-0 flex-1 gap-1 @max-sm:me-0"
      max={photo.size}
      value={sent}
    >
      <ProgressLabel className="truncate leading-5">{photo.name}</ProgressLabel>
      <ProgressTrack>
        <ProgressIndicator className="rounded-full" />
      </ProgressTrack>
    </Progress>
  ) : (
    <div className="min-w-0 flex-1">
      <p className="truncate font-medium text-sm leading-5">{photo.name}</p>
      <p
        className={`text-xs leading-4 ${state === 'dropped' ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
      >
        {megabytes(photo.size)} MB{state === 'dropped' ? ' · The connection dropped' : null}
      </p>
    </div>
  );
};

const PhotoState = ({ photo, upload, onRetry }: RowProps) => {
  const state = stateOf(photo, upload);
  const sent = sentOf(photo, upload);

  if (state === 'dropped') {
    return (
      <Button aria-label={`Try again, ${photo.name}`} onClick={onRetry} size="sm" variant="outline">
        Try again
      </Button>
    );
  }
  if (state === 'done') {
    return (
      <>
        <CheckIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <span className="sr-only">Sent</span>
      </>
    );
  }
  return state === 'sending' ? (
    <div aria-hidden="true" className="min-w-16 @max-sm:min-w-9 text-end tabular-nums">
      <p className="font-medium text-sm leading-5">{Math.round((sent / photo.size) * 100)}%</p>
      <p className="@max-sm:hidden text-muted-foreground text-xs leading-4">
        {megabytes(sent)} of {megabytes(photo.size)} MB
      </p>
    </div>
  ) : (
    <p className="text-muted-foreground text-sm">{state === 'waiting' ? 'Waiting' : 'Stopped'}</p>
  );
};

const PhotoRow = ({ photo, upload, onRetry }: RowProps) => (
  <li className="flex min-h-14 items-center gap-3 border-t px-4 py-2 first:border-t-0">
    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
      <photo.icon aria-hidden="true" className="size-4" />
    </span>
    <PhotoName photo={photo} upload={upload} />
    <PhotoState onRetry={onRetry} photo={photo} upload={upload} />
  </li>
);

export function Progress5() {
  const [upload, setUpload] = useState(atStart);
  const running = upload.queue.length > 0;
  const left = unsent(upload).length;
  const sent = photos.reduce((sum, photo) => sum + sentOf(photo, upload), 0);
  const size = photos.reduce((sum, photo) => sum + photo.size, 0);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => setUpload(sendMore), 600);
    return () => clearInterval(timer);
  }, [running]);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Photos for PO-48213</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {photos.length - left} of {photos.length} done
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {photos.map((photo) => (
            <PhotoRow
              key={photo.name}
              onRetry={() => setUpload(retry(photo.name))}
              photo={photo}
              upload={upload}
            />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p className="text-muted-foreground text-sm tabular-nums">
          {megabytes(sent)} of {megabytes(size)} MB sent
        </p>
        <Button onClick={() => setUpload(running ? cancel : sendRest)} variant="outline">
          {actionOf(upload)}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
