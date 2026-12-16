/* oxlint-disable cc-ui/icon-button-name, cc-ui/one-main-button, cc-ui/button-words -- This card
   shows what goes wrong without the guidelines. */
import { Trash2Icon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Input } from '@/registry/default/ui/input';

export const LaptopOrderWithoutGuidelines = () => (
  <Card>
    <CardHeader>
      <CardTitle>Laptop for a new starter</CardTitle>
    </CardHeader>
    <CardPanel className="flex flex-col gap-4">
      <div className="flex items-center gap-3 text-sm">
        <p className="flex-1 font-medium">
          Laptop, 14 inch
          <span className="block text-xs font-normal text-muted-foreground">LT-140</span>
        </p>
        <span className="tabular-nums">€1,140</span>
        <Button size="icon-sm" variant="ghost">
          <Trash2Icon aria-hidden="true" />
        </Button>
      </div>
      <Input defaultValue="Anton Klymko" />
      <Input defaultValue="Fergal Coffey" />
    </CardPanel>
    <CardFooter className="justify-end">
      <Button>Save</Button>
      <Button>Submit</Button>
    </CardFooter>
  </Card>
);
