'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';

const kinds = [
  {
    label: 'Send order',
    variant: 'default',
    name: 'Default',
    use: 'The main action, once on a screen',
  },
  {
    label: 'Save draft',
    variant: 'outline',
    name: 'Outline',
    use: 'The other actions of the page',
  },
  { label: 'Copy', variant: 'secondary', name: 'Secondary', use: 'It helps, and never competes' },
  { label: 'Cancel', variant: 'ghost', name: 'Ghost', use: 'Quiet, for rows and a way out' },
  {
    label: 'Delete',
    variant: 'destructive-outline',
    name: 'Destructive outline',
    use: 'An everyday delete',
  },
  {
    label: 'Delete for good',
    variant: 'destructive',
    name: 'Destructive',
    use: 'Only after a question',
  },
] as const;

type Kind = (typeof kinds)[number];

const About = ({ name, use }: Kind) => (
  <>
    <span className="font-medium text-foreground">{name}.</span> {use}
  </>
);

export function Button58() {
  const [pressed, setPressed] = useState<Kind>();

  return (
    <div className="flex w-full max-w-82 flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {kinds.map((kind) => (
          <Button key={kind.variant} onClick={() => setPressed(kind)} variant={kind.variant}>
            {kind.label}
          </Button>
        ))}
      </div>
      <p aria-live="polite" className="text-muted-foreground text-sm">
        {pressed ? <About {...pressed} /> : 'Press one to read what it is for'}
      </p>
    </div>
  );
}
