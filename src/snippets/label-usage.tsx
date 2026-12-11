import { useId } from 'react';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

export const EmailField = () => {
  const id = useId();

  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>Email</Label>
      <Input id={id} type="email" />
    </div>
  );
};
