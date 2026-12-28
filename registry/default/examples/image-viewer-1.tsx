import {
  ImageViewer,
  ImageViewerPopup,
  ImageViewerTrigger,
} from '@/registry/default/ui/image-viewer';

const photos = [
  {
    alt: 'A rack with 15 servers. The seventh one has an amber light.',
    name: 'Rack A4, front.jpg',
    note: '2.8 MB',
    src: '/pictures/rack.jpg',
  },
  {
    alt: 'Twelve disks in a server. Disk 7 is pulled out a little and has an amber light.',
    name: 'Disk 7, amber light.jpg',
    note: '3.1 MB',
    src: '/pictures/disk.jpg',
  },
  {
    alt: 'The label of the disk, with a bar code',
    name: 'Serial number.jpg',
    note: '1.4 MB',
    src: '/pictures/label.jpg',
  },
  {
    alt: 'A pallet with six boxes at the loading dock',
    name: 'Boxes on arrival.jpg',
    note: '2.2 MB',
    src: '/pictures/pallet.jpg',
  },
];

export function ImageViewer1() {
  return (
    <ImageViewer images={photos}>
      <div className="flex flex-wrap justify-center gap-2">
        {photos.map(({ alt, src }) => (
          <ImageViewerTrigger key={src} value={src}>
            <img alt={alt} className="size-20 object-cover" src={src} />
          </ImageViewerTrigger>
        ))}
      </div>
      <ImageViewerPopup />
    </ImageViewer>
  );
}
