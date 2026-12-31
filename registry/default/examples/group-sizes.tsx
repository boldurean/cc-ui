import { ShareIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Group, GroupSeparator } from '@/registry/default/ui/group';

const sizes = [
  { icon: 'icon-sm', text: 'sm' },
  { icon: 'icon', text: 'default' },
  { icon: 'icon-lg', text: 'lg' },
] as const;

export const GroupSizes = () => (
  <div className="flex flex-col items-center gap-5">
    {sizes.map(({ icon, text }) => (
      <Group aria-label="Order actions" key={text}>
        <Button size={text} variant="outline">
          Print
        </Button>
        <GroupSeparator />
        <Button size={text} variant="outline">
          Export
        </Button>
        <GroupSeparator />
        <Button aria-label="Share" size={icon} variant="outline">
          <ShareIcon aria-hidden="true" />
        </Button>
      </Group>
    ))}
  </div>
);
