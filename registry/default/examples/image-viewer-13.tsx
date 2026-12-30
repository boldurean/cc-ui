import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  ImageViewer,
  ImageViewerExtra,
  ImageViewerFooter,
  ImageViewerHeader,
  ImageViewerPopup,
  ImageViewerStage,
  ImageViewerTrigger,
  useImageViewer,
} from '@/registry/default/ui/image-viewer';

const port = '/pictures/port.jpg';

const photos = [
  {
    alt: 'Ten ports of a switch. The cable of one hangs out, and its light is amber.',
    name: 'Port 12.jpg',
    note: '2.0 MB',
    src: port,
  },
  {
    alt: 'A patch panel with blue cables, tied into one straight bundle',
    name: 'Patch panel.jpg',
    note: '2.4 MB',
    src: '/pictures/cables-after.jpg',
  },
];

const words: Record<string, string> = {
  [port]: 'The cable in port 12 came loose. That is why there is no link.',
};

const PhotoWords = () => {
  const { image } = useImageViewer();
  return (
    <ImageViewerExtra className="mx-auto flex items-center gap-2.5 px-4 pt-3 text-sm">
      <Avatar className="[--avatar-size:--spacing(6)]">
        <AvatarFallback className="bg-jade-500/12 text-[.625rem] text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
          TC
        </AvatarFallback>
      </Avatar>
      <p>{words[image?.src ?? ''] ?? 'Everything is tied up here. No loose cables.'}</p>
    </ImageViewerExtra>
  );
};

export function ImageViewer13() {
  return (
    <ImageViewer images={photos}>
      <div className="flex gap-2">
        {photos.map(({ alt, src }) => (
          <ImageViewerTrigger key={src} value={src}>
            <img alt={alt} className="h-20 w-32 object-cover" src={src} />
          </ImageViewerTrigger>
        ))}
      </div>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <ImageViewerStage />
        <PhotoWords />
        <ImageViewerFooter />
      </ImageViewerPopup>
    </ImageViewer>
  );
}
