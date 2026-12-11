import { Checkbox } from '@/registry/default/ui/checkbox';
import { Label } from '@/registry/default/ui/label';

export const ArrivalAlert = () => (
  <Label>
    <Checkbox name="notify" defaultChecked />
    Email me when the parts arrive
  </Label>
);
