'use client';

import { CheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';

type State = 'rest' | 'saving' | 'saved';

// Stands in for your server: the work takes a moment, and the good news stays a little longer.
const after: Partial<Record<State, { next: State; wait: number }>> = {
  saved: { next: 'rest', wait: 2000 },
  saving: { next: 'saved', wait: 1400 },
};

const Saved = () => (
  <>
    <CheckIcon aria-hidden="true" />
    Saved
  </>
);

export function Button57() {
  const [state, setState] = useState<State>('rest');

  useEffect(() => {
    const step = after[state];
    if (step === undefined) return undefined;
    const timer = window.setTimeout(() => setState(step.next), step.wait);
    return () => window.clearTimeout(timer);
  }, [state]);

  return (
    <>
      <Button
        className="min-w-28"
        focusableWhenDisabled
        loading={state === 'saving'}
        onClick={() => setState('saving')}
      >
        {state === 'saved' ? <Saved /> : 'Save changes'}
      </Button>
      <span aria-live="polite" className="sr-only">
        {state === 'saved' && 'Saved'}
      </span>
    </>
  );
}
