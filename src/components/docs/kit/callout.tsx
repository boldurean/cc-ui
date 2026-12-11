import type { ReactNode } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';

// The four asides of Apple's guidelines, drawn with our Alert. The variant says the kind.
// Note is a side fact, developer hands the code fact behind a guideline to the people who build it.
export const calloutTones = {
  note: { label: 'Note', variant: 'default' },
  developer: { label: 'Developer note', variant: 'default' },
  tip: { label: 'Tip', variant: 'info' },
  important: { label: 'Important', variant: 'warning' },
} as const;

type CalloutProps = { tone?: keyof typeof calloutTones; label?: string; children: ReactNode };

// An aside is part of the page, not news, so it is a note and never interrupts a screen reader.
export const Callout = ({ tone = 'note', label, children }: CalloutProps) => {
  const { label: toneLabel, variant } = calloutTones[tone];

  return (
    <Alert variant={variant} role="note" className="not-prose my-6">
      <AlertTitle>{label ?? toneLabel}</AlertTitle>
      <AlertDescription className="[&>p+p]:mt-0">{children}</AlertDescription>
    </Alert>
  );
};
