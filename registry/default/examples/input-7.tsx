import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Group } from '@/registry/default/ui/group';
import { Input } from '@/registry/default/ui/input';

export function Input7() {
  return (
    <Field>
      <FieldLabel>Room</FieldLabel>
      <Group aria-label="Add a room" className="w-full gap-2">
        <Input className="flex-1" placeholder="e.g. Server room 2" type="text" />
        <div>
          <Button variant="outline">Add</Button>
        </div>
      </Group>
    </Field>
  );
}
