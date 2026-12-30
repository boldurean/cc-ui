import type { ReactNode } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';

export const calloutTones = {
  note: { label: 'Note', variant: 'default' },
  developer: { label: 'Developer note', variant: 'default' },
  tip: { label: 'Tip', variant: 'info' },
  important: { label: 'Important', variant: 'warning' },
} as const;

type CalloutProps = { tone?: keyof typeof calloutTones; label?: string; children: ReactNode };

export const Callout = ({ tone = 'note', label, children }: CalloutProps) => {
  const { label: toneLabel, variant } = calloutTones[tone];

  return (
    <Alert variant={variant} role="note" className="not-prose my-6">
      <AlertTitle>{label ?? toneLabel}</AlertTitle>
      <AlertDescription className="wrap-anywhere [&>p+p]:mt-0">{children}</AlertDescription>
    </Alert>
  );
};
