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
    alt: 'A patch panel with blue cables, tied into one straight bundle',
    name: 'Rack B2, finished.jpg',
    note: 'Tim Collins, 14:05',
    src: '/pictures/cables-after.jpg',
  },
  {
    alt: 'The same panel in the morning, with cables that cross each other',
    name: 'Rack B2, this morning.jpg',
    note: 'Tim Collins, 08:30',
    src: '/pictures/cables-before.jpg',
  },
];

const answers = { approved: 'Approved', changes: 'Changes asked for' };

export function ImageViewer9() {
  const [answer, setAnswer] = useState<keyof typeof answers | null>(null);

  return (
    <ImageViewer images={photos}>
      <ImageViewerTrigger render={<Button variant="outline" />}>
        Look at the work
      </ImageViewerTrigger>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage />
        <ImageViewerFooter>
          <ImageViewerArrows />
          <ImageViewerPlace>{answer === null ? undefined : answers[answer]}</ImageViewerPlace>
          {answer === null ? (
            <>
              <Button onClick={() => setAnswer('changes')} variant="ghost">
                <span className="max-sm:hidden">Ask for changes</span>
                <span className="sm:hidden">Change it</span>
              </Button>
              <Button onClick={() => setAnswer('approved')}>Approve</Button>
            </>
          ) : (
            <Button onClick={() => setAnswer(null)} variant="outline">
              Undo
            </Button>
          )}
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
