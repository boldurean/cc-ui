import { DownloadIcon, ExternalLinkIcon, EyeIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { FileUploadItemIcon } from '@/registry/default/ui/file-upload';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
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
    alt: 'The label of the disk, with a bar code',
    name: 'Serial number.jpg',
    note: '1.4 MB',
    src: '/pictures/label.jpg',
  },
];

const rowClass =
  'flex w-full cursor-pointer items-center gap-3 rounded-none border-t px-4 py-3 text-start outline-none first:border-t-0 first:rounded-t-[inherit] last:rounded-b-[inherit] hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset focus-visible:ring-offset-0';

type FileProps = { name: string; note: string; picture?: ReactNode; end: ReactNode };

const FileWords = ({ name, note, picture, end }: FileProps) => (
  <>
    <FileUploadItemIcon name={name}>{picture}</FileUploadItemIcon>
    <span className="min-w-0 flex-1">
      <span className="block truncate font-medium text-sm leading-5">{name}</span>
      <span className="block text-muted-foreground text-xs leading-4">{note}</span>
    </span>
    <span className="flex shrink-0 items-center gap-1.5 text-muted-foreground text-xs [&_svg]:size-4">
      {end}
    </span>
  </>
);

const opensHere = (
  <>
    <span className="max-sm:sr-only">Opens here</span>
    <EyeIcon aria-hidden="true" />
  </>
);
const newTab = (
  <>
    <span className="max-sm:sr-only">New tab</span>
    <ExternalLinkIcon aria-hidden="true" />
  </>
);
const downloads = (
  <>
    <span className="max-sm:sr-only">Downloads</span>
    <DownloadIcon aria-hidden="true" />
  </>
);

export function ImageViewer5() {
  return (
    <ImageViewer images={photos}>
      <Frame className="w-full max-w-md">
        <FrameHeader className="px-4 py-3">
          <FrameTitle>Files in T-2052</FrameTitle>
        </FrameHeader>
        <FramePanel className="p-0">
          {photos.map(({ name, note, src }) => (
            <ImageViewerTrigger className={rowClass} key={src} value={src}>
              <FileWords
                end={opensHere}
                name={name}
                note={note}
                picture={<img alt="" src={src} />}
              />
            </ImageViewerTrigger>
          ))}
          <a
            className={rowClass}
            href="https://example.com/packing-list.pdf"
            rel="noreferrer"
            target="_blank"
          >
            <FileWords end={newTab} name="Packing list PO-48213.pdf" note="180 KB" />
          </a>
          <a className={rowClass} download href="https://example.com/switch-backup.zip">
            <FileWords end={downloads} name="Switch backup.zip" note="14 MB" />
          </a>
        </FramePanel>
      </Frame>
      <ImageViewerPopup />
    </ImageViewer>
  );
}
