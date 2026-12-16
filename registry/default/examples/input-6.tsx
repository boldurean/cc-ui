import { useId } from 'react';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

export function Input6() {
  const id = useId();
  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id}>Email</Label>
      <Input autoComplete="email" id={id} placeholder="e.g. tim@example.com" type="email" />
    </div>
  );
}
