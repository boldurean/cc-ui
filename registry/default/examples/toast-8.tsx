'use client';

import { useId, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { anchoredToastManager } from '@/registry/default/ui/toast';

const answerTime = 2000;

export function Toast8() {
  const noteId = useId();
  const sendRef = useRef<HTMLButtonElement>(null);
  const toastIdRef = useRef<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [failed, setFailed] = useState(false);

  function handleSend() {
    if (!sendRef.current || isSending) return;

    if (toastIdRef.current) {
      anchoredToastManager.close(toastIdRef.current);
      toastIdRef.current = null;
    }

    setIsSending(true);
    setFailed(false);

    new Promise<void>((_, reject) => {
      setTimeout(() => {
        setIsSending(false);
        setFailed(true);
        reject(new Error('Hartmann does not answer. Try again in a minute.'));
      }, answerTime);
    }).catch((error: Error) => {
      toastIdRef.current = anchoredToastManager.add({
        description: error.message,
        positionerProps: {
          anchor: sendRef.current,
          sideOffset: 4,
        },
        title: 'Couldn’t send the order',
        type: 'error',
      });
    });
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        aria-describedby={noteId}
        loading={isSending}
        onClick={handleSend}
        ref={sendRef}
        variant="outline"
      >
        Send order
      </Button>
      {/* The line keeps its height, so nothing moves when the error comes. */}
      <p className="min-h-5 text-destructive-foreground text-sm leading-5" id={noteId}>
        {failed ? 'Not sent, Hartmann does not answer' : null}
      </p>
    </div>
  );
}
