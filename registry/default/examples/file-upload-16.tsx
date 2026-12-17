'use client';

import { CameraIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  FileUpload,
  FileUploadItem,
  FileUploadItemContent,
  FileUploadItemIcon,
  FileUploadItemName,
  FileUploadItemNote,
  FileUploadItemRemove,
  FileUploadList,
  FileUploadTrigger,
} from '@/registry/default/ui/file-upload';

type Photo = { id: string; name: string; note: string; file?: File };

const firstPhotos: Photo[] = [
  { id: 'first', name: 'Boxes 1 to 4.jpg', note: 'Added at 09:12' },
  { id: 'second', name: 'Boxes 5 to 8.jpg', note: 'Added at 09:13' },
];

const toPhoto = (file: File): Photo => ({
  file,
  id: crypto.randomUUID(),
  name: file.name,
  note: 'Added just now',
});

export function FileUpload16() {
  const [photos, setPhotos] = useState(firstPhotos);

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-xl leading-6">Photo of the delivery</CardTitle>
        <CardDescription className="text-base sm:text-sm">
          All boxes in one picture, the labels to the front.
        </CardDescription>
      </CardHeader>
      <CardPanel className="pb-3">
        <FileUpload
          accept="image/*"
          multiple
          onFilesAdd={(files) => setPhotos((all) => [...all, ...files.map(toPhoto)])}
        >
          <FileUploadTrigger
            capture="environment"
            className="w-full"
            icon={<CameraIcon />}
            size="xl"
            variant="default"
          >
            Take a photo
          </FileUploadTrigger>
          <FileUploadTrigger className="w-full" size="xl">
            Choose from your photos
          </FileUploadTrigger>
          <FileUploadList className="mt-2">
            {photos.map(({ file, id, name, note }) => (
              <FileUploadItem className="min-h-16" key={id}>
                <FileUploadItemIcon file={file} name={name} />
                <FileUploadItemContent>
                  <FileUploadItemName>{name}</FileUploadItemName>
                  <FileUploadItemNote>{note}</FileUploadItemNote>
                </FileUploadItemContent>
                <FileUploadItemRemove
                  aria-label={`Remove ${name}`}
                  onClick={() => setPhotos((all) => all.filter((photo) => photo.id !== id))}
                  size="icon-lg"
                />
              </FileUploadItem>
            ))}
          </FileUploadList>
        </FileUpload>
      </CardPanel>
    </Card>
  );
}
