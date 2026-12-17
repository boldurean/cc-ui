'use client';

import { XIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';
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
  FileUploadItemIcon,
  FileUploadList,
  FileUploadPapers,
  FileUploadTitle,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';

const mostPhotos = 6;

// Drawn here, so the scene needs no picture files. Your own photos show themselves.
const Picture = ({ children }: { children: ReactNode }) => (
  <svg
    aria-hidden="true"
    className="size-full"
    preserveAspectRatio="xMidYMid slice"
    viewBox="0 0 128 96"
  >
    {children}
  </svg>
);

const DiskPicture = () => (
  <Picture>
    <path d="M0 0h128v96H0z" fill="#1b2230" />
    <path d="M10 14h108v30H10zM10 50h108v30H10z" fill="#39445a" />
    <path
      d="M18 22h18v14H18zM42 22h18v14H42zM66 22h18v14H66zM90 22h18v14H90zM18 58h18v14H18zM42 58h18v14H42zM66 58h18v14H66z"
      fill="#232b3a"
    />
    <path d="M90 58h18v14H90z" fill="#4a2226" />
    <path
      d="M22 33h3M46 33h3M70 33h3M94 33h3M22 69h3M46 69h3M70 69h3"
      stroke="#54c664"
      strokeWidth="2"
    />
    <path d="M94 69h3" stroke="#f12938" strokeWidth="3" />
  </Picture>
);

const LabelPicture = () => (
  <Picture>
    <path d="M0 0h128v96H0z" fill="#b9c4d3" />
    <rect fill="#fff" height="52" rx="4" width="88" x="20" y="24" />
    <path
      d="M30 34v20M34 34v20M40 34v20M43 34v20M49 34v20M55 34v20M58 34v20M64 34v20M70 34v20M73 34v20M79 34v20M85 34v20M90 34v20M97 34v20"
      stroke="#2a2a2b"
      strokeWidth="2"
    />
    <path d="M30 64h46" stroke="#8c8c8f" strokeWidth="3" />
  </Picture>
);

type Photo = { id: string; name: string; picture?: ReactNode; file?: File };

const firstPhotos: Photo[] = [
  { id: 'disk', name: 'Disk 4, red light', picture: <DiskPicture /> },
  { id: 'label', name: 'Serial number', picture: <LabelPicture /> },
];

const PhotoTile = ({ photo, onRemove }: { photo: Photo; onRemove: () => void }) => (
  <FileUploadItem className="relative p-0">
    <span className="sr-only">{photo.name}</span>
    <FileUploadItemIcon
      className="aspect-4/3 h-auto w-full rounded-lg"
      file={photo.file}
      name={photo.name}
    >
      {photo.picture}
    </FileUploadItemIcon>
    <Button
      aria-label={`Remove ${photo.name}`}
      className="absolute end-1.5 top-1.5 rounded-full before:rounded-full"
      onClick={onRemove}
      size="icon-xs"
      variant="outline"
    >
      <XIcon />
    </Button>
  </FileUploadItem>
);

export function FileUpload9() {
  const [photos, setPhotos] = useState(firstPhotos);
  const room = mostPhotos - photos.length;

  const add = (files: File[]) =>
    setPhotos((all) => [
      ...all,
      ...files.map((file) => ({ file, id: crypto.randomUUID(), name: file.name })),
    ]);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Broken disk, T-2041</CardTitle>
        <CardDescription>Rack A4, server 2. The label helps most.</CardDescription>
      </CardHeader>
      <CardPanel>
        <FileUpload
          accept="image/*"
          className="gap-3"
          disabled={room === 0}
          maxFiles={room}
          multiple
          onFilesAdd={add}
        >
          {photos.length > 0 && (
            <FileUploadList className="grid grid-cols-3 gap-2.5 *:not-first:border-t-0">
              {photos.map((photo) => (
                <PhotoTile
                  key={photo.id}
                  onRemove={() => setPhotos((all) => all.filter(({ id }) => id !== photo.id))}
                  photo={photo}
                />
              ))}
            </FileUploadList>
          )}
          <FileUploadArea variant="compact">
            <FileUploadPapers />
            <FileUploadHeader>
              <FileUploadTitle over="Let go to add">
                {room === 0 ? 'Six photos are in' : 'Add more photos'}
              </FileUploadTitle>
              <FileUploadDescription>
                {room === 0 ? 'Remove one to add another' : 'Drop them here, or take one now'}
              </FileUploadDescription>
            </FileUploadHeader>
            <FileUploadTrigger>Choose</FileUploadTrigger>
          </FileUploadArea>
        </FileUpload>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {photos.length} of {mostPhotos} photos
        </CardDescription>
        <Button disabled={photos.length === 0}>Send to Hartmann</Button>
      </CardFooter>
    </Card>
  );
}
