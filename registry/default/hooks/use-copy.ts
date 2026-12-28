'use client';

import { useCallback, useEffect, useState } from 'react';

export type Copyable = string | ClipboardItem;

export const writeToClipboard = async (content: Copyable) => {
  try {
    await (typeof content === 'string'
      ? navigator.clipboard.writeText(content)
      : navigator.clipboard.write([content]));
    return true;
  } catch {
    return false;
  }
};

export type CopyState = 'idle' | 'copied' | 'failed';

type Answer = { content: Copyable | null; state: CopyState };

const noAnswer: Answer = { content: null, state: 'idle' };

export type UseCopyOptions = { resetAfter?: number };

export const useCopy = ({ resetAfter = 2000 }: UseCopyOptions = {}) => {
  const [answer, setAnswer] = useState(noAnswer);

  useEffect(() => {
    if (answer === noAnswer) return undefined;
    const timer = setTimeout(() => setAnswer(noAnswer), resetAfter);
    return () => clearTimeout(timer);
  }, [answer, resetAfter]);

  const copy = useCallback(async (content: Copyable) => {
    const worked = await writeToClipboard(content);
    setAnswer({ content, state: worked ? 'copied' : 'failed' });
    return worked;
  }, []);

  const stateOf = (content: Copyable): CopyState =>
    content === answer.content ? answer.state : 'idle';

  return { copy, state: answer.state, stateOf };
};
