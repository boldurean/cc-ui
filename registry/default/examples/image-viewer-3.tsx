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
    alt: 'A pallet with six boxes at the loading dock',
    name: 'Boxes on arrival.jpg',
    note: '2.2 MB',
    src: '/pictures/pallet.jpg',
  },
  {
    alt: 'A box with a dent in its lower left corner',
    name: 'Dent on box 3.jpg',
    note: '1.6 MB',
    src: '/pictures/dent.jpg',
  },
];

export function ImageViewer3() {
  return (
    <ImageViewer images={photos}>
      <div className="flex gap-2">
        {photos.map(({ alt, src }) => (
          <ImageViewerTrigger key={src} value={src}>
            <img alt={alt} className="h-20 w-32 object-cover" src={src} />
          </ImageViewerTrigger>
        ))}
      </div>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage />
        <ImageViewerFooter>
          <ImageViewerArrows />
          <ImageViewerPlace />
          <Button variant="outline">Report damage</Button>
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
