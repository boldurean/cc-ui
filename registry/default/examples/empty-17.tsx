import { ServerIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';

export function Empty17() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <ServerIcon
            aria-hidden="true"
            className="size-12 text-muted-foreground"
            strokeWidth={1}
          />
        </EmptyMedia>
        <EmptyTitle>No servers in this rack</EmptyTitle>
        <EmptyDescription>All 42 units are free.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Place a server</Button>
      </EmptyContent>
    </Empty>
  );
}
