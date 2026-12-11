import { PackageIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';

export const NoOrders = () => (
  <Empty>
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <PackageIcon />
      </EmptyMedia>
      <EmptyTitle>No orders yet</EmptyTitle>
      <EmptyDescription>Orders appear here once a customer places one.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button>Create order</Button>
    </EmptyContent>
  </Empty>
);
