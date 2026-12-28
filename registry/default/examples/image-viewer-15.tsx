import { Button } from '@/registry/default/ui/button';
import {
  ImageViewer,
  ImageViewerFooter,
  ImageViewerHeader,
  ImageViewerMap,
  ImageViewerPicture,
  ImageViewerPopup,
  ImageViewerStage,
  ImageViewerTrigger,
} from '@/registry/default/ui/image-viewer';

const plans = [
  {
    alt: 'A plan with three racks side by side. One server in the middle rack is orange.',
    name: 'Rack plan, hall 1.png',
    note: '640 KB',
    src: '/pictures/plan.png',
  },
];

export function ImageViewer15() {
  return (
    <ImageViewer images={plans}>
      <ImageViewerTrigger render={<Button variant="outline" />}>Open the plan</ImageViewerTrigger>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage>
          <ImageViewerPicture />
          <ImageViewerMap />
        </ImageViewerStage>
        <ImageViewerFooter />
      </ImageViewerPopup>
    </ImageViewer>
  );
}
