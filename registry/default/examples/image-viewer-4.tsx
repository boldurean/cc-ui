import {
  ImageViewer,
  ImageViewerPopup,
  ImageViewerTrigger,
} from '@/registry/default/ui/image-viewer';

const photos = [
  {
    alt: 'Twelve disks in a server. Disk 7 is pulled out a little and has an amber light.',
    name: 'Disk 7, amber light.jpg',
    note: 'Anton Klymko, 09:12',
    src: '/pictures/disk.jpg',
  },
  {
    alt: 'A rack with 15 servers. The seventh one has an amber light.',
    name: 'Rack A4, front.jpg',
    note: 'Anton Klymko, 09:10',
    src: '/pictures/rack.jpg',
  },
  {
    alt: 'The label of the disk, with a bar code',
    name: 'Serial number.jpg',
    note: 'Anton Klymko, 09:13',
    src: '/pictures/label.jpg',
  },
];

export function ImageViewer4() {
  return (
    <ImageViewer images={photos}>
      <div className="flex w-full max-w-82 flex-col gap-3">
        <p className="font-medium text-sm">T-2052, disk 7 in rack A4</p>
        <div className="grid grid-cols-3 gap-2">
          {photos.map(({ alt, src }) => (
            <ImageViewerTrigger key={src} value={src}>
              <img alt={alt} className="aspect-square w-full object-cover" src={src} />
            </ImageViewerTrigger>
          ))}
        </div>
      </div>
      <ImageViewerPopup />
    </ImageViewer>
  );
}
