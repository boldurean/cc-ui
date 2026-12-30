import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { ImageZoom } from '@/registry/default/ui/image-viewer';

export function ImageViewer22() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Disk 7 does not answer</CardTitle>
        <CardDescription>Rack A4, Dublin. Sent by Tim Collins.</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4 text-sm">
        <p>The light is amber since this morning. The other eleven disks are fine.</p>
        <ImageZoom
          alt="Twelve disks in a server, disk 7 has an amber light"
          className="aspect-16/9 w-64 rounded-lg object-cover"
          src="/pictures/disk.jpg"
        />
      </CardPanel>
    </Card>
  );
}
