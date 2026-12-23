'use client';

import { CheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button, ButtonStates } from '@/registry/default/ui/button';
import { Spinner } from '@/registry/default/ui/spinner';

const states = {
  rest: 'Save changes',
  saving: (
    <>
      <Spinner aria-hidden="true" />
      Saving
    </>
  ),
  saved: (
    <>
      <CheckIcon aria-hidden="true" />
      Saved
    </>
  ),
};

type State = keyof typeof states;

// Stands in for your server: the work takes a moment, and the good news stays a little longer.
const after: Partial<Record<State, { next: State; wait: number }>> = {
  saved: { next: 'rest', wait: 2000 },
  saving: { next: 'saved', wait: 1400 },
};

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
        disabled={state === 'saving'}
        focusableWhenDisabled
        onClick={() => setState('saving')}
      >
        <ButtonStates states={states} value={state} />
      </Button>
      <span aria-live="polite" className="sr-only">
        {state === 'saved' && 'Saved'}
      </span>
    </>
  );
}
