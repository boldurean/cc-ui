import type { ReactNode } from 'react';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';

const withoutALook =
  'rounded-none bg-transparent p-0 dark:bg-transparent *:data-[slot=resizable-panel]:rounded-none *:data-[slot=resizable-panel]:border-0 *:data-[slot=resizable-panel]:bg-transparent *:data-[slot=resizable-panel]:shadow-none *:data-[slot=resizable-panel]:before:hidden';

const phone = 328;
const wideScene = 672;
const roomForWords = 56;

export const Pulled = ({ children }: { children: ReactNode }) => {
  const panel = useResizablePanel({
    defaultSize: wideScene,
    maxSize: wideScene,
    minSize: phone,
  });

  return (
    <ResizablePanelGroup className={withoutALook}>
      <ResizablePanel panel={panel}>{children}</ResizablePanel>
      <ResizableHandle aria-label="Width of the scene" panel={panel} />
      <ResizablePanel className="justify-center ps-2" minSize={roomForWords}>
        <p className="text-balance text-xs text-muted-foreground @max-lg/resizable:hidden">
          Pull to change the width
        </p>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
};
