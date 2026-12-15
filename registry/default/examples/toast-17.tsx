'use client';

import { FileIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { toastManager } from '@/registry/default/ui/toast';

const toastId = 'price-list-upload';

const steps = {
  ready: { contract: '1.4 MB', prices: '10 MB', note: 'Not uploaded yet', action: 'Upload' },
  uploading: { contract: 'Uploading', prices: 'Uploading', note: 'Uploading', action: 'Upload' },
  stopped: {
    contract: 'Uploaded',
    prices: '6 of 10 MB',
    note: '1 of 2 uploaded',
    action: 'Try again',
  },
  resuming: {
    contract: 'Uploaded',
    prices: 'Uploading',
    note: '1 of 2 uploaded',
    action: 'Try again',
  },
  done: { contract: 'Uploaded', prices: 'Uploaded', note: 'Both uploaded', action: 'Upload again' },
};

type Step = keyof typeof steps;

const resume = (setStep: (step: Step) => void) => {
  setStep('resuming');
  toastManager.update(toastId, {
    type: 'loading',
    title: 'Uploading the rest',
    description: '4 MB to go',
    actionProps: undefined,
  });
};

// No timeout: the reason stays until people read it.
const showStopped = (onRetry: () => void) =>
  toastManager.add({
    id: toastId,
    type: 'error',
    priority: 'high',
    title: 'The price list did not upload',
    description: 'The connection dropped. We kept the first 6 MB, so the rest goes fast.',
    timeout: 0,
    actionProps: { children: 'Try again', onClick: onRetry },
  });

const showDone = () =>
  toastManager.add({
    id: toastId,
    type: 'success',
    priority: 'low',
    title: 'The price list is uploaded',
    description: 'Both files from Northlink are in',
    timeout: 5000,
    actionProps: undefined,
  });

const useUpload = () => {
  const [step, setStep] = useState<Step>('ready');

  useEffect(() => {
    if (step !== 'uploading' && step !== 'resuming') return undefined;

    const finish = {
      uploading: () => {
        setStep('stopped');
        showStopped(() => resume(setStep));
      },
      resuming: () => {
        setStep('done');
        showDone();
      },
    };
    const timer = setTimeout(finish[step], 1500);

    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => () => toastManager.close(toastId), []);

  return {
    step,
    upload: () => (step === 'stopped' ? resume(setStep) : setStep('uploading')),
  };
};

type FileRowProps = { name: string; state: string; failed?: boolean };

const FileRow = ({ name, state, failed = false }: FileRowProps) => (
  <li className="flex items-center gap-3 border-t px-4 py-3 text-sm first:border-t-0">
    <FileIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
    <span
      className={`shrink-0 tabular-nums ${failed ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
    >
      {state}
    </span>
  </li>
);

export function Toast17() {
  const { step, upload } = useUpload();
  const { contract, prices, note, action } = steps[step];

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Files from Northlink</FrameTitle>
        <p className="text-muted-foreground text-sm">2 files</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          <FileRow name="Support contract 2027.pdf" state={contract} />
          <FileRow failed={step === 'stopped'} name="Price list, December.xlsx" state={prices} />
        </ul>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {note}
        </p>
        <Button loading={step === 'uploading' || step === 'resuming'} onClick={upload}>
          {action}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
