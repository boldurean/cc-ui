import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';

export const SearchHint = () => (
  <p className="text-muted-foreground text-sm">
    Press{' '}
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>{' '}
    to search parts.
  </p>
);
