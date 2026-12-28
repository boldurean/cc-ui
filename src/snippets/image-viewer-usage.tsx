import {
  ImageViewer,
  ImageViewerPopup,
  ImageViewerTrigger,
} from '@/registry/default/ui/image-viewer';

const photos = [
  { src: '/pictures/rack.jpg', name: 'Rack A4, front.jpg', alt: 'A rack with 15 servers' },
  { src: '/pictures/label.jpg', name: 'Serial number.jpg', alt: 'A label with a bar code' },
];

export const TicketPhotos = () => (
  <ImageViewer images={photos}>
    {photos.map(({ src, alt }) => (
      <ImageViewerTrigger key={src} value={src}>
        <img alt={alt} className="size-20 object-cover" src={src} />
      </ImageViewerTrigger>
    ))}
    <ImageViewerPopup />
  </ImageViewer>
);
