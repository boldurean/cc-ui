'use client';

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
    alt: 'Ten ports of a switch. The cable of one hangs out, and its light is amber.',
    name: 'Port 12.jpg',
    note: 'Just now',
    src: '/pictures/port.jpg',
  },
  {
    alt: 'A patch panel with cables that cross each other',
    name: 'Patch panel.jpg',
    note: '2 minutes ago',
    src: '/pictures/cables-before.jpg',
  },
];

export function ImageViewer21() {
  const [src, setSrc] = useState('/pictures/port.jpg');
  const [added, setAdded] = useState<string[]>([]);
  const isAdded = added.includes(src);
  const toggle = () =>
    setAdded((last) => (isAdded ? last.filter((other) => other !== src) : [...last, src]));

  return (
    <ImageViewer images={photos} onValueChange={setSrc} value={src}>
      <ImageViewerTrigger render={<Button variant="outline" />}>
        Photos from today
      </ImageViewerTrigger>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage />
        <ImageViewerFooter>
          <ImageViewerArrows />
          <ImageViewerPlace>{isAdded ? 'In T-2061' : undefined}</ImageViewerPlace>
          <Button onClick={toggle} variant={isAdded ? 'outline' : 'default'}>
            {isAdded ? 'Take it out' : 'Add to ticket'}
          </Button>
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
