import { QrCodeIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

export function Button27() {
  return (
    <Group aria-label="Ways to sign in">
      <Tooltip>
        <TooltipTrigger render={<Button aria-label="Sign in with a QR code" size="icon" />}>
          <QrCodeIcon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipPopup>Sign in with a QR code</TooltipPopup>
      </Tooltip>
      <GroupSeparator className="bg-primary/72" />
      <Button>Sign in</Button>
    </Group>
  );
}
