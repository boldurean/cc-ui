'use client';

import { ClockIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

const minutesInDay = 24 * 60;

// Times are kept as minutes after midnight. Text that is no time gives null.
const readTime = (text: string) => {
  const [, hours, minutes] = text.trim().match(/^([01]?\d|2[0-3]):?([0-5]\d)$/) ?? [];
  return hours === undefined ? null : Number(hours) * 60 + Number(minutes);
};

const writeTime = (time: number) =>
  `${Math.floor(time / 60)}:${String(time % 60).padStart(2, '0')}`;

// A shift that ends before it starts runs past midnight.
const writeLength = (start: number, end: number) => {
  const length = (end - start + minutesInDay) % minutesInDay;
  const minutes = length % 60;
  return `${Math.floor(length / 60)} h${minutes > 0 ? ` ${minutes} min` : ''}`;
};

// Each part is as wide as its text, and the one being typed gets a gray ground.
const partClassName =
  '*:field-sizing-content *:h-6! *:w-auto! *:min-w-8 *:rounded-sm *:px-1! *:leading-6! *:transition-none! *:focus:bg-input';

interface TimePartProps {
  label: string;
  note: string;
  onChange: (time: number) => void;
  time: number;
}

const TimePart = ({ label, note, onChange, time }: TimePartProps) => {
  const [text, setText] = useState(writeTime(time));

  const type = (next: string) => {
    setText(next);
    onChange(readTime(next) ?? time);
  };

  return (
    <InputGroupInput
      aria-describedby={note}
      aria-label={label}
      autoComplete="off"
      className={partClassName}
      inputMode="numeric"
      maxLength={5}
      onBlur={() => setText(writeTime(time))}
      onValueChange={type}
      size={5}
      value={text}
    />
  );
};

export function InputGroup22() {
  const id = useId();
  const [start, setStart] = useState(6 * 60);
  const [end, setEnd] = useState(14 * 60 + 30);

  return (
    <div className="flex w-full max-w-82 flex-col items-start gap-2">
      <p className="font-medium text-base/4.5 sm:text-sm/4" id={id}>
        Shift on Thursday
      </p>
      <InputGroup aria-labelledby={id} className="h-9 sm:h-8">
        <TimePart label="Start" note={`${id}-note`} onChange={setStart} time={start} />
        <span aria-hidden="true" className="text-muted-foreground">
          –
        </span>
        <TimePart label="End" note={`${id}-note`} onChange={setEnd} time={end} />
        <InputGroupAddon className="pe-1">
          <ClockIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupAddon
          align="inline-end"
          aria-live="polite"
          className="ms-auto text-muted-foreground tabular-nums"
        >
          {writeLength(start, end)}
        </InputGroupAddon>
      </InputGroup>
      <p className="text-muted-foreground text-xs" id={`${id}-note`}>
        With a break of 30 minutes
      </p>
    </div>
  );
}
