import { Checkbox } from '@/registry/default/ui/checkbox';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Switch } from '@/registry/default/ui/switch';

export function FieldInline() {
  return (
    <div className="flex flex-col gap-4">
      <Field>
        <FieldLabel>
          <Checkbox />
          Accept terms and conditions
        </FieldLabel>
      </Field>
      <Field>
        <FieldLabel>
          <Switch />
          Email notifications
        </FieldLabel>
      </Field>
    </div>
  );
}
