import { Button, buttonVariants } from '@/registry/default/ui/button';
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarLink,
  ToolbarSeparator,
} from '@/registry/default/ui/toolbar';

export function Toolbar2() {
  return (
    <Toolbar aria-label="Order" className="max-[22.5rem]:flex-wrap">
      <ToolbarGroup>
        <ToolbarButton render={<Button variant="ghost" />}>Copy</ToolbarButton>
        <ToolbarButton render={<Button variant="ghost" />}>Print</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarLink className={buttonVariants({ variant: 'link' })} href="#examples">
        Open orders
      </ToolbarLink>
    </Toolbar>
  );
}
