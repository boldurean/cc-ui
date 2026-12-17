import { useEffect, useRef, useState } from 'react';
import type { Question } from '@/components/docs/check/check.worker';
import type { Reading } from '@/components/docs/check/read-code';
import { componentNames } from '@/components/docs/kit/sources';

type Answer = { id: number; reading: Reading };
export type Outcome = Reading | { kind: 'tooSlow' } | { kind: 'notLoaded' };

const afterLastKey = 150;
// The first answer also waits for the reader itself to load, on a slow line too.
const patience = { first: 20_000, later: 4000 };

const startWorker = () =>
  new Worker(new URL('./check.worker.ts', import.meta.url), { type: 'module' });

/** What the rules say about this code. While people type, the last answer stays. */
export const useReading = (code: string) => {
  const worker = useRef<Worker>(undefined);
  const lastId = useRef(0);
  const hasAnswered = useRef(false);
  const [outcome, setOutcome] = useState<Outcome>();

  useEffect(() => () => worker.current?.terminate(), []);

  useEffect(() => {
    if (code.trim() === '') return undefined;
    const stopped = new AbortController();
    const { signal } = stopped;

    const ask = () => {
      const reader = (worker.current ??= startWorker());
      const id = (lastId.current += 1);
      const stopWith = (kind: 'tooSlow' | 'notLoaded') => {
        reader.terminate();
        worker.current = undefined;
        setOutcome({ kind });
      };
      const giveUp = setTimeout(
        () => stopWith(hasAnswered.current ? 'tooSlow' : 'notLoaded'),
        hasAnswered.current ? patience.later : patience.first
      );
      signal.addEventListener('abort', () => clearTimeout(giveUp));
      reader.addEventListener(
        'message',
        ({ data }: MessageEvent<Answer>) => {
          if (data.id !== id) return;
          clearTimeout(giveUp);
          hasAnswered.current = true;
          setOutcome(data.reading);
        },
        { signal }
      );
      reader.addEventListener('error', () => stopWith('notLoaded'), { signal });
      reader.postMessage({ id, code, components: componentNames } satisfies Question);
    };

    const wait = setTimeout(ask, afterLastKey);
    signal.addEventListener('abort', () => clearTimeout(wait));
    return () => stopped.abort();
  }, [code]);

  return code.trim() === '' ? undefined : outcome;
};
