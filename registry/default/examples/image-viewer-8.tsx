'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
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
  ImageViewerZoom,
} from '@/registry/default/ui/image-viewer';

const serial = 'SN-4471-2096';

const photos = [
  {
    alt: `The label of a disk, with a bar code and the number ${serial}`,
    name: 'Serial number.jpg',
    note: '1.4 MB',
    src: '/pictures/label.jpg',
  },
];

export function ImageViewer8() {
  const [isCopied, setIsCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard.writeText(serial).catch(() => undefined);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <ImageViewer images={photos}>
      <ImageViewerTrigger render={<Button variant="outline" />}>Show the label</ImageViewerTrigger>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage />
        <ImageViewerFooter>
          <ImageViewerPlace>{isCopied ? 'Copied' : ''}</ImageViewerPlace>
          <ImageViewerZoom />
          <Button
            icon={isCopied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
            onClick={copy}
            variant="outline"
          >
            Copy {serial}
          </Button>
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
