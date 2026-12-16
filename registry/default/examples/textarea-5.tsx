import { useId } from 'react';
import { Label } from '@/registry/default/ui/label';
import { Textarea } from '@/registry/default/ui/textarea';

export function Textarea5() {
  const id = useId();
  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id}>Message to the supplier</Label>
      <Textarea id={id} placeholder="e.g. One box is missing" />
    </div>
  );
}
