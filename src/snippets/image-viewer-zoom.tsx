import { ImageZoom } from '@/registry/default/ui/image-viewer';

export const TicketPhoto = () => (
  <ImageZoom
    alt="Disk 7 has an amber light"
    className="size-20 rounded-lg object-cover"
    src="/pictures/disk.jpg"
  />
);
