import { Button } from '@/registry/default/ui/button';
import { Group, GroupSeparator } from '@/registry/default/ui/group';

export const OrderActions = () => (
  <Group aria-label="Order actions">
    <Button variant="outline">Print</Button>
    <GroupSeparator />
    <Button variant="outline">Export</Button>
  </Group>
);
