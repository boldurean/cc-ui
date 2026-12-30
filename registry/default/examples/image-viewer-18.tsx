'use client';

import {
  ImageViewer,
  ImageViewerExtra,
  ImageViewerFooter,
  ImageViewerHeader,
  ImageViewerPopup,
  ImageViewerStage,
  ImageViewerTrigger,
  useImageViewer,
} from '@/registry/default/ui/image-viewer';
import { cn } from 'cn';

const photos = [
  {
    alt: 'A pallet with six boxes at the loading dock',
    name: 'Boxes on arrival.jpg',
    src: '/pictures/pallet.jpg',
  },
  {
    alt: 'A box with a dent in its lower left corner',
    name: 'Dent on box 3.jpg',
    src: '/pictures/dent.jpg',
  },
  {
    alt: 'The label of a disk, with a bar code',
    name: 'Serial number.jpg',
    src: '/pictures/label.jpg',
  },
  {
    alt: 'An open laptop with a blue screen background',
    name: 'Laptop for Leeds.jpg',
    src: '/pictures/laptop.jpg',
  },
  {
    alt: 'Ten ports of a switch. The cable of one hangs out, and its light is amber.',
    name: 'Port 12.jpg',
    src: '/pictures/port.jpg',
  },
].map((photo) => ({ ...photo, note: 'Photos of today' }));

const SmallOnes = () => {
  const { image, setValue } = useImageViewer();

  return (
    <ImageViewerExtra className="flex justify-center gap-2.5 px-3 pt-4 pb-1 max-sm:gap-2">
      {photos.map(({ name, src }) => (
        <button
          aria-label={name}
          aria-pressed={src === image?.src}
          className={cn(
            'w-14 min-w-0 cursor-pointer rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            src === image?.src
              ? 'ring-2 ring-primary ring-offset-2 ring-offset-background'
              : 'opacity-64 hover:opacity-100'
          )}
          key={src}
          onClick={() => setValue(src)}
          type="button"
        >
          <img alt="" className="aspect-8/5 w-full rounded-md object-cover" src={src} />
        </button>
      ))}
    </ImageViewerExtra>
  );
};

export function ImageViewer18() {
  return (
    <ImageViewer images={photos}>
      <ImageViewerTrigger>
        <span className="relative block">
          <img
            alt="The photos of today"
            className="h-36 w-58 object-cover"
            src="/pictures/pallet.jpg"
          />
          <span className="absolute end-2 bottom-2 rounded-md bg-popover px-2 py-1 font-medium text-popover-foreground text-xs">
            5 photos
          </span>
        </span>
      </ImageViewerTrigger>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage />
        <SmallOnes />
        <ImageViewerFooter />
      </ImageViewerPopup>
    </ImageViewer>
  );
}
