'use client';

import { Trash2Icon, UndoIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  ImageViewer,
  ImageViewerArrows,
  ImageViewerFooter,
  ImageViewerHeader,
  ImageViewerPlace,
  ImageViewerPopup,
  ImageViewerStage,
  ImageViewerTrigger,
} from '@/registry/default/ui/image-viewer';

const first = '/pictures/pallet.jpg';
const copy = '/pictures/pallet.jpg?copy';

const allPhotos = [
  {
    alt: 'A pallet with six boxes at the loading dock',
    name: 'Boxes on arrival.jpg',
    note: '2.2 MB',
    src: first,
  },
  {
    alt: 'The same pallet with six boxes, once more',
    name: 'Boxes on arrival, copy.jpg',
    note: '2.2 MB',
    src: copy,
  },
  {
    alt: 'A box with a dent in its lower left corner',
    name: 'Dent on box 3.jpg',
    note: '1.6 MB',
    src: '/pictures/dent.jpg',
  },
];

export function ImageViewer12() {
  const [src, setSrc] = useState(copy);
  const [deleted, setDeleted] = useState<string | null>(null);
  const photos = allPhotos.filter((photo) => photo.src !== deleted);

  const remove = () => {
    setDeleted(src);
    setSrc(photos.find((photo) => photo.src !== src)?.src ?? first);
  };
  const bringBack = () => {
    setSrc(deleted ?? first);
    setDeleted(null);
  };

  return (
    <ImageViewer images={photos} onValueChange={setSrc} value={src}>
      <ImageViewerTrigger render={<Button variant="outline" />}>
        Tidy up the photos
      </ImageViewerTrigger>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage />
        <ImageViewerFooter>
          <ImageViewerArrows />
          <ImageViewerPlace />
          {deleted === null ? (
            <Button
              icon={<Trash2Icon aria-hidden="true" />}
              onClick={remove}
              variant="destructive-outline"
            >
              Delete
            </Button>
          ) : (
            <Button icon={<UndoIcon aria-hidden="true" />} onClick={bringBack} variant="outline">
              Bring it back
            </Button>
          )}
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
