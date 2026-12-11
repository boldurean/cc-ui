import { PinIcon } from 'lucide-react';
import { Toggle } from '@/registry/default/ui/toggle';

export const PinOrder = () => (
  <Toggle aria-label="Pin order" variant="outline">
    <PinIcon />
  </Toggle>
);
