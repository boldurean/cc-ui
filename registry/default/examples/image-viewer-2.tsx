import { Button } from '@/registry/default/ui/button';
import {
  ImageViewer,
  ImageViewerPopup,
  ImageViewerTrigger,
} from '@/registry/default/ui/image-viewer';

const photos = [
  {
    alt: 'A pallet with six boxes at the loading dock',
    name: 'Boxes on arrival.jpg',
    note: '2.2 MB',
    src: '/pictures/pallet.jpg',
  },
];

export function ImageViewer2() {
  return (
    <ImageViewer images={photos}>
      <ImageViewerTrigger render={<Button variant="outline" />}>Show the photo</ImageViewerTrigger>
      <ImageViewerPopup />
    </ImageViewer>
  );
}
