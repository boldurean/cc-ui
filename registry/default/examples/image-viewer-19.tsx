'use client';

import { LockIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  ImageViewer,
  ImageViewerFooter,
  ImageViewerHeader,
  ImageViewerMessage,
  ImageViewerPlace,
  ImageViewerPopup,
  ImageViewerStage,
  ImageViewerTrigger,
} from '@/registry/default/ui/image-viewer';

const photos = [{ name: 'Hall 2, door code.jpg', note: 'Dublin', src: '' }];

export function ImageViewer19() {
  const [hasAsked, setHasAsked] = useState(false);

  return (
    <ImageViewer images={photos}>
      <ImageViewerTrigger render={<Button variant="outline" />}>
        <LockIcon aria-hidden="true" />
        Door code of hall 2
      </ImageViewerTrigger>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage>
          <ImageViewerMessage
            description="Vasilii Boldurean can let you in."
            icon={<LockIcon aria-hidden="true" />}
            title="Only the site team can see this photo"
          />
        </ImageViewerStage>
        <ImageViewerFooter>
          <ImageViewerPlace>{hasAsked ? 'You get a message soon' : ''}</ImageViewerPlace>
          <Button onClick={() => setHasAsked((last) => !last)} variant="outline">
            {hasAsked ? 'Take it back' : 'Ask for access'}
          </Button>
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
