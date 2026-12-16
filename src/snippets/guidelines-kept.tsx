import { Trash2Icon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

const RemoveButton = () => (
  <Tooltip>
    <TooltipTrigger render={<Button aria-label="Remove laptop" size="icon-sm" variant="ghost" />}>
      <Trash2Icon aria-hidden="true" />
    </TooltipTrigger>
    <TooltipPopup>Remove laptop</TooltipPopup>
  </Tooltip>
);

export const LaptopOrder = () => (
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
        <RemoveButton />
      </div>
      <Field>
        <FieldLabel>For</FieldLabel>
        <Input defaultValue="Anton Klymko" />
      </Field>
      <Field>
        <FieldLabel>Approved by</FieldLabel>
        <Input defaultValue="Fergal Coffey" />
      </Field>
    </CardPanel>
    <CardFooter className="justify-end">
      <Button variant="outline">Save draft</Button>
      <Button>Order laptop</Button>
    </CardFooter>
  </Card>
);
