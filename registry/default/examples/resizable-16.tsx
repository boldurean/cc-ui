'use client';

import { Button } from '@/registry/default/ui/button';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';

const sites = [
  { name: 'Dublin', free: 336 },
  { name: 'Leeds', free: 120 },
  { name: 'Cork', free: 78 },
];

// The page under test. It looks at its own width, not at the width of the screen.
const Page = () => (
  <div className="@container flex-1 p-5">
    <div className="flex flex-col gap-3 @md:flex-row @md:items-center @md:justify-between">
      <div>
        <h3 className="font-semibold">Free rack space</h3>
        <p className="text-muted-foreground text-sm">534 units in three places</p>
      </div>
      <Button>Book rack space</Button>
    </div>
    <div className="mt-4 grid gap-2 @md:grid-cols-3">
      {sites.map(({ name, free }) => (
        <div
          className="flex items-baseline justify-between rounded-lg border px-4 py-3 @md:block"
          key={name}
        >
          <p className="text-muted-foreground text-sm">{name}</p>
          <p className="font-semibold text-lg tabular-nums">{free}</p>
        </div>
      ))}
    </div>
  </div>
);

export function Resizable16() {
  const page = useResizablePanel({ defaultSize: 360, maxSize: 720, minSize: 280 });

  return (
    <ResizablePanelGroup className="@lg/resizable:h-88">
      <ResizablePanel panel={page}>
        <Page />
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the page" panel={page} />
      <ResizablePanel
        className="items-center justify-center bg-muted p-4 text-center"
        minSize={110}
      >
        <p className="font-semibold tabular-nums @max-lg/resizable:hidden">
          {Math.round(page.size ?? 0)} px
        </p>
        <p className="text-muted-foreground text-sm @max-lg/resizable:hidden">Pull the edge</p>
        <p className="hidden text-muted-foreground text-sm @max-lg/resizable:block">
          On a wide screen you can pull the edge of the page.
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
