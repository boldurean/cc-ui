'use client';

import { CheckIcon, PlusIcon } from 'lucide-react';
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
import { Toggle } from '@/registry/default/ui/toggle';

const photos = [
  {
    alt: 'A pallet with six boxes at the loading dock',
    name: 'Boxes on arrival.jpg',
    note: '2.2 MB',
    src: '/pictures/pallet.jpg',
  },
  {
    alt: 'A box with a dent in its lower left corner',
    name: 'Dent on box 3.jpg',
    note: '1.6 MB',
    src: '/pictures/dent.jpg',
  },
  {
    alt: 'The label of a disk, with a bar code',
    name: 'Serial number.jpg',
    note: '1.4 MB',
    src: '/pictures/label.jpg',
  },
];

export function ImageViewer10() {
  const [src, setSrc] = useState('/pictures/dent.jpg');
  const [picked, setPicked] = useState(['/pictures/pallet.jpg', '/pictures/dent.jpg']);
  const isPicked = picked.includes(src);
  const number = photos.findIndex((photo) => photo.src === src) + 1;
  const toggle = (on: boolean) =>
    setPicked((last) => (on ? [...last, src] : last.filter((other) => other !== src)));

  return (
    <ImageViewer images={photos} onValueChange={setSrc} value={src}>
      <div className="flex flex-col items-center gap-3">
        <ImageViewerTrigger render={<Button variant="outline" />}>Choose photos</ImageViewerTrigger>
        <p className="text-muted-foreground text-sm">{picked.length} of 3 go into the report</p>
      </div>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage />
        <ImageViewerFooter>
          <ImageViewerArrows />
          <ImageViewerPlace>
            {number} of {photos.length}, {picked.length} picked
          </ImageViewerPlace>
          <Toggle onPressedChange={toggle} pressed={isPicked} variant="outline">
            {isPicked ? <CheckIcon aria-hidden="true" /> : <PlusIcon aria-hidden="true" />}
            In the report
          </Toggle>
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
