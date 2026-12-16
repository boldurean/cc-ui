import { Checkbox } from '@/registry/default/ui/checkbox';
import { Label } from '@/registry/default/ui/label';

export function Checkbox2() {
  return (
    <Label>
      <Checkbox defaultChecked disabled />
      Include serial numbers
    </Label>
  );
}
