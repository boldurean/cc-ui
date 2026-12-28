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

const screen = '/pictures/screen.png';

const screenshots = [
  {
    alt: 'An app with an error message in the middle of the window',
    name: 'Error at start.png',
    note: 'Sent today, 10:24',
    src: screen,
  },
];

const words = { copied: 'Copied', failed: 'Your browser cannot copy pictures', idle: '' };

const pictureOfScreen = async () => (await fetch(screen)).blob();

export function ImageViewer16() {
  const { copy, state } = useCopy();
  const handleCopy = () => copy(new ClipboardItem({ 'image/png': pictureOfScreen() }));

  return (
    <ImageViewer images={screenshots}>
      <ImageViewerTrigger>
        <img
          alt="Screenshot of the error"
          className="h-36 w-58 rounded-lg border object-cover"
          src={screen}
        />
      </ImageViewerTrigger>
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
            onClick={handleCopy}
            variant="outline"
          >
            Copy picture
          </Button>
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
