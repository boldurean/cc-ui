import { Label } from '@/registry/default/ui/label';
import { Switch } from '@/registry/default/ui/switch';

export function Switch6() {
  return (
    <Label>
      <Switch className="[--thumb-size:--spacing(4)] sm:[--thumb-size:--spacing(3)]" />
      Low stock alerts
    </Label>
  );
}
