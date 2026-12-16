import { Button } from '@/registry/default/ui/button';
import { Input } from '@/registry/default/ui/input';
import { Toolbar, ToolbarButton, ToolbarInput } from '@/registry/default/ui/toolbar';

export function Toolbar3() {
  return (
    <Toolbar aria-label="Find an order">
      <ToolbarInput
        aria-label="Order number"
        placeholder="e.g. PO-48213"
        render={<Input className="w-40" />}
      />
      <ToolbarButton render={<Button variant="outline" />}>Find</ToolbarButton>
    </Toolbar>
  );
}
