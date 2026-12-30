import { Button } from '@/registry/default/ui/button';
import {
  ImageViewer,
  ImageViewerDownload,
  ImageViewerExtra,
  ImageViewerFooter,
  ImageViewerHeader,
  ImageViewerPlace,
  ImageViewerPopup,
  ImageViewerStage,
  ImageViewerTrigger,
} from '@/registry/default/ui/image-viewer';

const sides = [
  {
    alt: 'A patch panel with blue, yellow and white cables that cross each other',
    label: 'Before',
    src: '/pictures/cables-before.jpg',
  },
  {
    alt: 'The same panel with blue cables only, tied into one straight bundle',
    label: 'After',
    src: '/pictures/cables-after.jpg',
  },
];

const photos = [
  { name: 'Rack B2, patch panel', note: '2 photos', src: '/pictures/cables-after.jpg' },
];

export function ImageViewer7() {
  return (
    <ImageViewer images={photos}>
      <ImageViewerTrigger render={<Button variant="outline" />}>
        Before and after
      </ImageViewerTrigger>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage className="place-items-stretch">
          <ImageViewerExtra className="grid min-h-0 grid-cols-2 gap-0.75 overflow-hidden rounded-lg max-sm:grid-cols-1 max-sm:grid-rows-2">
            {sides.map(({ alt, label, src }) => (
              <figure className="relative min-h-0 min-w-0" key={label}>
                <img alt={alt} className="absolute size-full object-cover" src={src} />
                <figcaption className="absolute start-2.5 top-2.5 rounded-md bg-popover px-2 py-1 font-medium text-popover-foreground text-xs">
                  {label}
                </figcaption>
              </figure>
            ))}
          </ImageViewerExtra>
        </ImageViewerStage>
        <ImageViewerFooter>
          <ImageViewerPlace>Cleaned up on 14 December</ImageViewerPlace>
          <ImageViewerDownload />
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
