'use client';

import { RotateCwIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  ImageViewer,
  ImageViewerFooter,
  ImageViewerHeader,
  ImageViewerPlace,
  ImageViewerPopup,
  ImageViewerStage,
  ImageViewerTrigger,
} from '@/registry/default/ui/image-viewer';
import { cn } from 'cn';

const photo = {
  alt: 'A laptop with a black screen on a wooden desk',
  name: 'Laptop, black screen.jpg',
  note: '2.4 MB',
  src: '/pictures/laptop-black.jpg',
};

const quarter = 90;

export function ImageViewer17() {
  const [turned, setTurned] = useState(quarter);
  const [saved, setSaved] = useState(quarter);
  const liesOnItsSide = turned % (2 * quarter) !== 0;

  return (
    <ImageViewer images={[photo]}>
      <ImageViewerTrigger render={<Button variant="outline" />}>Turn the photo</ImageViewerTrigger>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage>
          <img
            alt={photo.alt}
            className={cn(
              'absolute top-1/2 left-1/2 -translate-1/2 transition-[rotate] duration-200 ease-out motion-reduce:transition-none',
              liesOnItsSide ? 'max-h-[100cqw] max-w-[100cqh]' : 'max-h-[100cqh] max-w-[100cqw]'
            )}
            src={photo.src}
            style={{ rotate: `${turned}deg` }}
          />
        </ImageViewerStage>
        <ImageViewerFooter>
          <ImageViewerPlace>{turned === saved ? 'Saved' : 'Not saved yet'}</ImageViewerPlace>
          <Button
            icon={<RotateCwIcon aria-hidden="true" />}
            onClick={() => setTurned((last) => last + quarter)}
            variant="outline"
          >
            Turn
          </Button>
          <Button onClick={() => setSaved(turned)}>Save</Button>
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
