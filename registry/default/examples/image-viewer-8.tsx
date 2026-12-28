'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useCopy } from '@/registry/default/hooks/use-copy';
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

const words = { copied: 'Copied', failed: 'Not copied. Type it from the photo', idle: '' };

export function ImageViewer8() {
  const { copy, state } = useCopy();
  return (
    <ImageViewer images={photos}>
      <ImageViewerTrigger render={<Button variant="outline" />}>Show the label</ImageViewerTrigger>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage />
        <ImageViewerFooter>
          <ImageViewerPlace>{words[state]}</ImageViewerPlace>
          <ImageViewerZoom />
          <Button
            icon={
              state === 'copied' ? (
                <CheckIcon aria-hidden="true" />
              ) : (
                <CopyIcon aria-hidden="true" />
              )
            }
            onClick={() => copy(serial)}
            variant="outline"
          >
            Copy {serial}
          </Button>
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
