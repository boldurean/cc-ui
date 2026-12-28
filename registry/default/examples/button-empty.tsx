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
