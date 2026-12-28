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

const copyPicture = async () => {
  const picture = fetch(screen).then((answer) => answer.blob());
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': picture })]);
};

export function ImageViewer16() {
  const [state, setState] = useState<keyof typeof words>('idle');
  const copy = () =>
    copyPicture().then(
      () => setState('copied'),
      () => setState('failed')
    );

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
            onClick={copy}
            variant="outline"
          >
            Copy picture
          </Button>
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
