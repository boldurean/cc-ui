import { Checkbox } from '@/registry/default/ui/checkbox';
import { Label } from '@/registry/default/ui/label';

export function CheckboxStates() {
  return (
    <div className="flex flex-col gap-3">
      <Label>
        <Checkbox />
        Off
      </Label>
      <Label>
        <Checkbox defaultChecked />
        On
      </Label>
      <Label>
        <Checkbox indeterminate />
        Mixed
      </Label>
      <Label>
        <Checkbox defaultChecked disabled />
        Disabled
      </Label>
      <Label>
        <Checkbox aria-invalid />
        Invalid
      </Label>
    </div>
  );
}
