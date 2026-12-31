import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

type FormCardProps = { title: string; label: string; value: string; action: string };

export const FormCard = ({ title, label, value, action }: FormCardProps) => (
  <Card className="w-full">
    <CardHeader>
      <CardTitle>{title}</CardTitle>
    </CardHeader>
    <CardPanel>
      <Field>
        <FieldLabel>{label}</FieldLabel>
        <Input defaultValue={value} />
      </Field>
    </CardPanel>
    <CardFooter className="justify-end">
      <Button variant="outline">Cancel</Button>
      <Button>{action}</Button>
    </CardFooter>
  </Card>
);
