import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/registry/default/ui/empty';

export function Empty16() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>No visits this week</EmptyTitle>
        <EmptyDescription>New ones show up here as soon as someone plans them.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
