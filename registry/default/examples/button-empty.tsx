import { TruckIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';

// An empty page has one thing to do. The button names it, and a link offers help beside it.
export const ButtonEmpty = () => (
  <Empty>
    <EmptyHeader>
      <EmptyMedia variant="icon">
        <TruckIcon aria-hidden="true" />
      </EmptyMedia>
      <EmptyTitle>No transfers yet</EmptyTitle>
      <EmptyDescription>Book one to move stock between sites.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent className="flex-row flex-wrap justify-center gap-2">
      <Button variant="link">Read the guide</Button>
      <Button>Book a transfer</Button>
    </EmptyContent>
  </Empty>
);
