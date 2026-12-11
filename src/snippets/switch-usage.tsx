import { useState } from 'react';
import { Label } from '@/registry/default/ui/label';
import { Switch } from '@/registry/default/ui/switch';

export const LowStockAlerts = () => {
  const [enabled, setEnabled] = useState(true);

  return (
    <Label>
      <Switch checked={enabled} onCheckedChange={setEnabled} />
      Low stock alerts
    </Label>
  );
};
