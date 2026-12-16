import { BoldIcon } from 'lucide-react';
import { Toggle } from '@/registry/default/ui/toggle';

export function Toggle3() {
  return (
    <Toggle aria-label="Bold" variant="outline">
      <BoldIcon />
    </Toggle>
  );
}
