'use client';

import { ImageIcon } from 'lucide-react';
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

const photos = [
  {
    alt: 'An open laptop with a blue screen background',
    name: 'Laptop, open.jpg',
    note: '1.8 MB',
    src: '/pictures/laptop.jpg',
  },
  {
    alt: 'The same laptop on a wooden desk, switched off',
    name: 'Laptop, off.jpg',
    note: '1.5 MB',
    src: '/pictures/laptop-black.jpg',
  },
];

export function ImageViewer11() {
  const [src, setSrc] = useState('/pictures/laptop.jpg');
  const [cover, setCover] = useState('/pictures/laptop-black.jpg');
  const isCover = src === cover;

  return (
    <ImageViewer images={photos} onValueChange={setSrc} value={src}>
      <div className="flex flex-col items-center gap-3">
        <img
          alt="The cover of the laptop, 14 inch"
          className="h-28 w-44 rounded-lg object-cover"
          src={cover}
        />
        <ImageViewerTrigger
          render={<Button variant="outline" />}
          value={photos.find((photo) => photo.src !== cover)?.src}
        >
          Pick another cover
        </ImageViewerTrigger>
      </div>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage />
        <ImageViewerFooter>
          <ImageViewerArrows />
          <ImageViewerPlace />
          <Button
            disabled={isCover}
            focusableWhenDisabled
            icon={<ImageIcon aria-hidden="true" />}
            onClick={() => setCover(src)}
            variant="outline"
          >
            {isCover ? 'This is the cover' : 'Use as cover'}
          </Button>
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
