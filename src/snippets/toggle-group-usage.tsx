import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon } from 'lucide-react';
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupSeparator,
} from '@/registry/default/ui/toggle-group';

export const NoteAlignment = () => (
  <ToggleGroup aria-label="Text alignment" defaultValue={['left']} variant="outline">
    <ToggleGroupItem aria-label="Align left" value="left">
      <AlignLeftIcon />
    </ToggleGroupItem>
    <ToggleGroupSeparator />
    <ToggleGroupItem aria-label="Align center" value="center">
      <AlignCenterIcon />
    </ToggleGroupItem>
    <ToggleGroupSeparator />
    <ToggleGroupItem aria-label="Align right" value="right">
      <AlignRightIcon />
    </ToggleGroupItem>
  </ToggleGroup>
);
