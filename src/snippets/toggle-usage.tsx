import { PinIcon } from 'lucide-react';
import { Toggle } from '@/registry/default/ui/toggle';

export const PinOrder = () => (
  <Toggle aria-label="Pinned order" variant="outline">
    <PinIcon />
  </Toggle>
);
