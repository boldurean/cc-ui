import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

// A form footer: the way out on the far left, the quiet step, then the main action last.
export const ButtonForm = () => (
  <Card className="w-full">
    <CardHeader>
      <CardTitle>New transfer</CardTitle>
      <CardDescription>Move stock between two sites.</CardDescription>
    </CardHeader>
    <CardPanel className="grid grid-cols-2 gap-4">
      <Field>
        <FieldLabel>From</FieldLabel>
        <Input defaultValue="Birmingham" />
      </Field>
      <Field>
        <FieldLabel>To</FieldLabel>
        <Input defaultValue="Leeds" />
      </Field>
      <Field>
        <FieldLabel>Quantity</FieldLabel>
        <Input defaultValue="24" inputMode="numeric" />
      </Field>
    </CardPanel>
    <CardFooter className="gap-2">
      <Button variant="destructive-outline">Discard</Button>
      <Button variant="outline" className="ms-auto">
        Save draft
      </Button>
      <Button>Book transfer</Button>
    </CardFooter>
  </Card>
);
