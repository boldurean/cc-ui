'use client';

import { ScanBarcodeIcon } from 'lucide-react';
import { type FormEvent, useEffect, useId, useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { Skeleton } from '@/registry/default/ui/skeleton';
import { Spinner } from '@/registry/default/ui/spinner';

const answerTime = 1800;

const parts = [
  { id: 'SD-018', name: 'SSD, 960 GB', stock: 24 },
  { id: 'PC-204', name: 'Patch cable, 3 m', stock: 340 },
  { id: 'CN-018', name: 'Cage nuts, 100', stock: 2410 },
  { id: 'RK-220', name: 'Rail kit, 2U', stock: 12 },
];

type Part = (typeof parts)[number];
type Step = 'looking' | 'ready' | 'unknown' | 'twice';

const partWith = (code: string) => parts.find(({ id }) => id === code);

const notes: Record<Step, string> = {
  looking: 'Looking up the part',
  ready: 'Scan the next part, or type its number',
  unknown: 'No part has this number, check the label',
  twice: 'This part is on the list already',
};

type ScanFieldProps = {
  code: string;
  step: Step;
  title: string;
  onCode: (code: string) => void;
  onScan: () => void;
};

const ScanField = ({ code, step, title, onCode, onScan }: ScanFieldProps) => {
  const note = useId();
  const scan = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onScan();
  };

  return (
    <form className="flex flex-col gap-2 p-3" noValidate onSubmit={scan}>
      <InputGroup>
        <InputGroupInput
          aria-describedby={note}
          aria-invalid={step === 'unknown' || undefined}
          aria-labelledby={title}
          autoCapitalize="characters"
          autoComplete="off"
          autoCorrect="off"
          enterKeyHint="search"
          onValueChange={onCode}
          placeholder="e.g. RK-220"
          readOnly={step === 'looking'}
          spellCheck={false}
          value={code}
        />
        <InputGroupAddon>
          <ScanBarcodeIcon aria-hidden="true" />
        </InputGroupAddon>
        {step === 'looking' && (
          <InputGroupAddon align="inline-end">
            <Spinner aria-hidden="true" />
          </InputGroupAddon>
        )}
      </InputGroup>
      <p
        aria-live="polite"
        className={`text-xs leading-4 @max-xs:min-h-8 ${step === 'unknown' ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
        id={note}
      >
        {notes[step]}
      </p>
    </form>
  );
};

const rowClassName = 'flex items-center justify-between gap-4 border-t px-4 py-2 first:border-t-0';

const WaitingRow = () => (
  <li aria-hidden="true" className={rowClassName}>
    <div>
      <div className="flex h-5 items-center">
        <Skeleton className="h-2.5 w-28 rounded-full" />
      </div>
      <div className="flex h-4 items-center">
        <Skeleton className="h-2 w-16 rounded-full" />
      </div>
    </div>
    <Skeleton className="h-2.5 w-18 rounded-full" />
  </li>
);

const PartRow = ({ part }: { part: Part }) => (
  <li className={rowClassName}>
    <div className="min-w-0">
      <p className="font-medium text-sm leading-5">{part.name}</p>
      <p className="text-muted-foreground text-xs leading-4">{part.id}</p>
    </div>
    <p className="shrink-0 text-muted-foreground text-sm tabular-nums">
      {part.stock.toLocaleString('en')} in stock
    </p>
  </li>
);

export function InputGroup24() {
  const title = useId();
  const [code, setCode] = useState('SD-018');
  const [step, setStep] = useState<Step>('looking');
  const [found, setFound] = useState(parts.slice(1, 3));

  // The timer stands in for the server that knows the parts.
  useEffect(() => {
    if (step !== 'looking') return undefined;
    const timer = setTimeout(() => {
      const part = partWith(code);
      setStep(part ? 'ready' : 'unknown');
      setCode(part ? '' : code);
      setFound((list) => (part ? [part, ...list] : list));
    }, answerTime);
    return () => clearTimeout(timer);
  }, [step, code]);

  const type = (next: string) => {
    setCode(next.toUpperCase());
    setStep('ready');
  };
  const scan = () => {
    if (step === 'looking' || code.trim() === '') return;
    setCode(code.trim());
    setStep(found.some(({ id }) => id === code.trim()) ? 'twice' : 'looking');
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle id={title}>Scan the delivery</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {found.length} parts<span className="@max-xs:sr-only"> found</span>
        </p>
      </FrameHeader>
      <FramePanel className="p-0">
        <ScanField code={code} onCode={type} onScan={scan} step={step} title={title} />
      </FramePanel>
      <FramePanel className="overflow-hidden p-0">
        {/* Three rows high, so the frame keeps its size while parts come in. */}
        <ScrollArea className="h-39.5" scrollFade>
          <ul aria-busy={step === 'looking'} aria-label="Parts found">
            {step === 'looking' && <WaitingRow />}
            {found.map((part) => (
              <PartRow key={part.id} part={part} />
            ))}
          </ul>
        </ScrollArea>
      </FramePanel>
    </Frame>
  );
}
