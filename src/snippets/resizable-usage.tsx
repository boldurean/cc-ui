import type { ReactNode } from 'react';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';

type TicketsProps = { list: ReactNode; ticket: ReactNode };

export const Tickets = ({ list, ticket }: TicketsProps) => {
  const side = useResizablePanel({ defaultSize: 280, minSize: 200, maxSize: 400 });

  return (
    <ResizablePanelGroup className="@lg/resizable:h-96">
      <ResizablePanel panel={side}>{list}</ResizablePanel>
      <ResizableHandle aria-label="Width of the ticket list" panel={side} />
      <ResizablePanel minSize={320}>{ticket}</ResizablePanel>
    </ResizablePanelGroup>
  );
};
