'use client';

import { InfoIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  ImageViewer,
  ImageViewerDownload,
  ImageViewerFooter,
  ImageViewerHeader,
  ImageViewerPlace,
  ImageViewerPopup,
  ImageViewerStage,
  ImageViewerTrigger,
  ImageViewerZoom,
  useImageViewer,
} from '@/registry/default/ui/image-viewer';

const second = '/pictures/plan.png?version=2';
const third = '/pictures/plan.png?version=3';

const alt = 'A plan with three racks side by side. One server in the middle rack is orange.';

const versions = [
  { alt, name: 'Rack plan, hall 1.png', note: 'Version 2', src: second },
  { alt, name: 'Rack plan, hall 1.png', note: 'Version 3', src: third },
];

const Notice = () => {
  const { image, setValue } = useImageViewer();
  const isOld = image?.src === second;

  return (
    <div
      className="flex min-h-11 shrink-0 items-center gap-2 bg-warning/8 ps-4 pe-2 text-sm data-current:bg-success/8 sm:mx-1"
      data-current={isOld ? undefined : ''}
    >
      <InfoIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
      <p aria-live="polite" className="flex-1">
        {isOld ? 'Version 3 is from today.' : 'This is the newest one.'}
      </p>
      <Button onClick={() => setValue(isOld ? third : second)} size="sm" variant="outline">
        {isOld ? 'Open version 3' : 'Back to version 2'}
      </Button>
    </div>
  );
};

export function ImageViewer20() {
  return (
    <ImageViewer images={versions}>
      <ImageViewerTrigger render={<Button variant="outline" />}>Open version 2</ImageViewerTrigger>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <Notice />
        <ImageViewerStage />
        <ImageViewerFooter>
          <ImageViewerPlace />
          <ImageViewerZoom />
          <ImageViewerDownload />
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
