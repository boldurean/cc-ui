import { CalendarDaysIcon, ChevronDownIcon, MailIcon, TriangleAlertIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

export function Group13() {
  return (
    <Group aria-label="Subscribe">
      <Button>Subscribe</Button>
      <GroupSeparator className="bg-primary/72" />
      <Menu>
        <MenuTrigger render={<Button aria-label="More ways to subscribe" size="icon" />}>
          <ChevronDownIcon aria-hidden="true" className="size-4" />
        </MenuTrigger>
        <MenuPopup align="end">
          <MenuItem>
            <MailIcon aria-hidden="true" />
            Subscribe by email
          </MenuItem>
          <MenuItem>
            <CalendarDaysIcon aria-hidden="true" />
            Subscribe for a week
          </MenuItem>
          <MenuItem>
            <TriangleAlertIcon aria-hidden="true" />
            Subscribe to alerts only
          </MenuItem>
        </MenuPopup>
      </Menu>
    </Group>
  );
}
