'use client';

import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';

export const ToggleGroupOneOrMany = () => (
  <div className="flex flex-wrap items-center justify-center gap-6">
    <ToggleGroup
      aria-label="Text alignment"
      defaultValue={['left']}
      onValueChange={(value, details) => value.length === 0 && details.cancel()}
    >
      <ToggleGroupItem aria-label="Align left" value="left">
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Align center" value="center">
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Align right" value="right">
        <AlignRightIcon />
      </ToggleGroupItem>
    </ToggleGroup>
    <ToggleGroup aria-label="Text style" defaultValue={['bold', 'italic']} multiple>
      <ToggleGroupItem aria-label="Bold" value="bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Italic" value="italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem aria-label="Underline" value="underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  </div>
);
