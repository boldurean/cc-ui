'use client';

import { CheckIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  ImageViewer,
  ImageViewerArrows,
  ImageViewerFooter,
  ImageViewerHeader,
  ImageViewerPicture,
  ImageViewerPlace,
  ImageViewerPopup,
  ImageViewerStage,
  ImageViewerTrigger,
  useImageViewer,
} from '@/registry/default/ui/image-viewer';

const dent = '/pictures/dent.jpg';

const photos = [
  {
    alt: 'A box with a dent in its lower left corner',
    name: 'Dent on box 3.jpg',
    note: 'Tim Collins, 08:20',
    src: dent,
  },
  {
    alt: 'A pallet with six boxes at the loading dock',
    name: 'Boxes on arrival.jpg',
    note: 'Tim Collins, 08:18',
    src: '/pictures/pallet.jpg',
  },
];

const Ring = () => {
  const { image } = useImageViewer();
  return image?.src === dent ? (
    <span className="absolute top-[61%] left-[20.5%] aspect-square w-[19%] rounded-full border-3 border-white shadow-[0_0_0_1px_rgb(0_0_0/25%),inset_0_0_0_1px_rgb(0_0_0/25%)]" />
  ) : null;
};

export function ImageViewer6() {
  const [isReported, setIsReported] = useState(false);

  return (
    <ImageViewer images={photos}>
      <ImageViewerTrigger render={<Button variant="outline" />} value={dent}>
        Show the damage
      </ImageViewerTrigger>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage>
          <ImageViewerPicture>
            <Ring />
          </ImageViewerPicture>
        </ImageViewerStage>
        <ImageViewerFooter>
          <ImageViewerArrows />
          <ImageViewerPlace />
          <Button
            icon={isReported ? <CheckIcon aria-hidden="true" /> : undefined}
            onClick={() => setIsReported((last) => !last)}
            variant="outline"
          >
            {isReported ? 'Reported' : 'Report damage'}
          </Button>
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
