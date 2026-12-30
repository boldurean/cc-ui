'use client';

import { MapPinIcon } from 'lucide-react';
import { type MouseEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  ImageViewer,
  ImageViewerExtra,
  ImageViewerFooter,
  ImageViewerHeader,
  ImageViewerPicture,
  ImageViewerPlace,
  ImageViewerPopup,
  ImageViewerStage,
  ImageViewerTrigger,
} from '@/registry/default/ui/image-viewer';

const photos = [
  {
    alt: 'A rack with 15 servers. The seventh one has an amber light.',
    name: 'Rack A4, front.jpg',
    note: '2.8 MB',
    src: '/pictures/rack.jpg',
  },
];

type Mark = { id: number; title: string; note: string; left: number; top: number };

const firstMarks: Mark[] = [
  { id: 1, left: 28, note: 'SW-480, 6 ports free', title: 'Core switch', top: 10.8 },
  { id: 2, left: 62, note: 'Disk 7 has an amber light', title: 'Server 7', top: 42.7 },
  { id: 3, left: 28, note: 'Goes back on 18 December', title: 'Old server', top: 85.2 },
];

const Dot = ({ children }: { children: number }) => (
  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-[.6875rem] text-primary-foreground leading-none ring-2 ring-white">
    {children}
  </span>
);

const MarkList = ({ marks }: { marks: Mark[] }) => (
  <ImageViewerExtra className="w-60 overflow-y-auto px-5 max-sm:hidden">
    <ol className="flex flex-col gap-4">
      {marks.map(({ id, title, note }) => (
        <li className="flex gap-2.5" key={id}>
          <Dot>{id}</Dot>
          <span className="text-sm leading-5">
            <span className="block font-medium">{title}</span>
            <span className="block text-muted-foreground text-xs">{note}</span>
          </span>
        </li>
      ))}
    </ol>
  </ImageViewerExtra>
);

export function ImageViewer14() {
  const [marks, setMarks] = useState(firstMarks);
  const [isAdding, setIsAdding] = useState(false);

  const add = ({ clientX, clientY, currentTarget, detail }: MouseEvent) => {
    const { height, left, top, width } = currentTarget.getBoundingClientRect();
    const isKey = detail === 0;
    const spot = {
      left: isKey ? 50 : ((clientX - left) / width) * 100,
      top: isKey ? 50 : ((clientY - top) / height) * 100,
    };
    setMarks([...marks, { id: marks.length + 1, note: 'Just now', title: 'New mark', ...spot }]);
    setIsAdding(false);
  };

  return (
    <ImageViewer images={photos}>
      <ImageViewerTrigger render={<Button variant="outline" />}>Show the marks</ImageViewerTrigger>
      <ImageViewerPopup>
        <ImageViewerHeader />
        <div className="flex min-h-0 flex-1">
          <ImageViewerStage className="sm:me-0">
            <ImageViewerPicture>
              {marks.map(({ id, left, top }) => (
                <span
                  className="absolute -translate-1/2"
                  key={id}
                  style={{ left: `${left}%`, top: `${top}%` }}
                >
                  <Dot>{id}</Dot>
                </span>
              ))}
              {isAdding && (
                <button
                  aria-label="Put the mark here"
                  className="absolute inset-0 cursor-crosshair outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                  onClick={add}
                  type="button"
                />
              )}
            </ImageViewerPicture>
          </ImageViewerStage>
          <MarkList marks={marks} />
        </div>
        <ImageViewerFooter>
          <ImageViewerPlace>
            {isAdding ? 'Press on the photo' : `${marks.length} marks`}
          </ImageViewerPlace>
          <Button
            icon={isAdding ? undefined : <MapPinIcon aria-hidden="true" />}
            onClick={() => setIsAdding((last) => !last)}
            variant={isAdding ? 'ghost' : 'outline'}
          >
            {isAdding ? 'Cancel' : 'Add a mark'}
          </Button>
        </ImageViewerFooter>
      </ImageViewerPopup>
    </ImageViewer>
  );
}
