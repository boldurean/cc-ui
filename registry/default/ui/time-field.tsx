'use client';

import { cn } from 'cn';
import { CheckIcon, ClockIcon } from 'lucide-react';
import type React from 'react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  countsToTwelve,
  readTime,
  type SettledTime,
  settleTime,
  timesFrom,
  timesWith,
  timeText,
} from '@/registry/default/lib/time';
import {
  Combobox,
  ComboboxInput,
  ComboboxList,
  ComboboxPopup,
  ComboboxPrimitive,
} from '@/registry/default/ui/combobox';

type Messages = {
  notATime: (text: string) => string;
  tooEarly: (min: string) => string;
  tooLate: (max: string) => string;
};

const englishMessages: Messages = {
  notATime: (text) => (/\d/.test(text) ? `There is no ${text}` : 'Write a time such as 09:30'),
  tooEarly: (min) => `Not before ${min}`,
  tooLate: (max) => `Not after ${max}`,
};

type TimeProps = {
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (time: string | null) => void;
  min?: string;
  max?: string;
  step?: number;
  locale?: string;
  noteFor?: (time: string) => string | undefined;
  problemWith?: (time: string) => string | undefined;
  messages?: Partial<Messages>;
};

type ControlProps = {
  className?: string;
  disabled?: boolean;
  name?: string;
  readOnly?: boolean;
  required?: boolean;
};

type InputProps = Omit<
  React.ComponentProps<typeof ComboboxInput>,
  keyof ControlProps | keyof TimeProps | 'onChange' | 'startAddon' | 'triggerProps'
>;

export type TimeFieldProps = InputProps & TimeProps & ControlProps;

const neverChanges = () => () => undefined;

const useTimeWriter = (locale?: string) => {
  const isTwelve = useSyncExternalStore(
    neverChanges,
    () => countsToTwelve(locale),
    () => locale !== undefined && countsToTwelve(locale)
  );
  return { isTwelve, write: (time: string) => timeText(time, locale, isTwelve) };
};

const useStoredTime = ({ value, defaultValue = null, onValueChange }: TimeProps) => {
  const [ownTime, setOwnTime] = useState(defaultValue);
  const time = value === undefined ? ownTime : value;
  const changeTime = (next: string | null) => {
    if (next === time) return;
    setOwnTime(next);
    onValueChange?.(next);
  };
  return { changeTime, time };
};

type Draft = { text: string; isLeft: boolean };

const useDraft = ({ time, changeTime }: ReturnType<typeof useStoredTime>) => {
  const [{ draft, timeSeen }, setState] = useState<{ draft?: Draft; timeSeen: string | null }>({
    timeSeen: time,
  });
  if (timeSeen !== time) setState({ timeSeen: time });

  const type = (text: string) => setState({ draft: { isLeft: false, text }, timeSeen: time });
  const settle = ({ time: next, wrongText }: SettledTime) => {
    setState({ draft: wrongText ? { isLeft: true, text: wrongText } : undefined, timeSeen: next });
    changeTime(next);
  };
  return { draft, settle, type };
};

const useTimeField = (props: TimeProps) => {
  const { locale, max, messages, min, problemWith, step } = props;
  const stored = useStoredTime(props);
  const { time } = stored;
  const { draft, settle, type } = useDraft(stored);
  const { isTwelve, write } = useTimeWriter(locale);
  const { notATime, tooEarly, tooLate } = { ...englishMessages, ...messages };

  const problemOf = (one: string) => {
    if (min !== undefined && one < min) return tooEarly(write(min));
    if (max !== undefined && one > max) return tooLate(write(max));
    return problemWith?.(one);
  };
  const problemInText = (text: string) => {
    const typed = readTime(text, locale);
    return typed ? problemOf(typed) : notATime(text);
  };
  const isAllowed = (one: string) => problemOf(one) === undefined;
  const leave = () => {
    if (draft && !draft.isLeft) settle(settleTime(draft.text, { isAllowed, locale, write }));
  };

  const range = { max, min, step };
  const typedText = draft?.isLeft === false ? draft.text.trim() : '';
  const shownProblem = draft?.isLeft ? problemInText(draft.text) : time && problemOf(time);
  return {
    isAllowed,
    isTwelve,
    isTyping: typedText !== '',
    isHalfTyped: draft?.isLeft === false && readTime(typedText, locale) === undefined,
    isTypedTime: readTime(typedText, locale) !== undefined,
    leave,
    problem: draft?.isLeft === false ? undefined : shownProblem || undefined,
    settle,
    text: draft?.text ?? (time === null ? '' : write(time)),
    time,
    times: typedText === '' ? timesWith(time, range) : timesFrom(typedText, range, locale),
    type,
    write,
  };
};

const centerRowOf = (mark: HTMLElement | null) => {
  const row = mark?.closest<HTMLElement>('[data-slot=time-field-item]');
  const list = row?.closest<HTMLElement>('[data-slot=scroll-area-viewport]');
  if (!row || !list) return;
  const distanceFromTop = row.getBoundingClientRect().top - list.getBoundingClientRect().top;
  list.scrollTop += distanceFromTop - (list.clientHeight - row.clientHeight) / 2;
};

type TimeRowProps = {
  time: string;
  text: string;
  note?: string;
  isAllowed: boolean;
  isCenteredWhenPicked: boolean;
};

const TimeRow = ({ time, text, note, isAllowed, isCenteredWhenPicked }: TimeRowProps) => (
  <ComboboxPrimitive.Item
    className="flex min-h-8 cursor-default items-center gap-3 rounded-sm px-2 py-1 text-base tabular-nums outline-hidden data-disabled:pointer-events-none not-in-data-unsure:data-highlighted:bg-accent data-disabled:opacity-64 sm:min-h-7 sm:text-sm"
    data-slot="time-field-item"
    disabled={!isAllowed}
    value={time}
  >
    <span className="flex-1 whitespace-nowrap">{text}</span>
    {note && <span className="whitespace-nowrap text-muted-foreground text-xs">{note}</span>}
    <ComboboxPrimitive.ItemIndicator ref={isCenteredWhenPicked ? centerRowOf : undefined}>
      <CheckIcon aria-hidden="true" className="size-4" />
    </ComboboxPrimitive.ItemIndicator>
  </ComboboxPrimitive.Item>
);

type TimeFieldState = ReturnType<typeof useTimeField>;
type InputKeyEvent = Parameters<NonNullable<InputProps['onKeyDown']>>[0];
type Highlight = { time?: string; isChosen: boolean };

const useTimeList = ({ isAllowed, isHalfTyped, leave, times, type }: TimeFieldState) => {
  const [isAskedFor, setIsAskedFor] = useState(false);
  const [highlight, setHighlight] = useState<Highlight>({ isChosen: false });
  const isOpen = isAskedFor && times.length > 0;
  const isUnsure = isHalfTyped && !highlight.isChosen;
  const takesEnter =
    isOpen && !isUnsure && highlight.time !== undefined && isAllowed(highlight.time);

  const leaveOnEnter = (event: InputKeyEvent) => {
    if (takesEnter) return;
    if (isUnsure) event.preventBaseUIHandler();
    setIsAskedFor(false);
    leave();
  };
  const markFirstRow = (event: InputKeyEvent) => {
    if (!isOpen || !isUnsure) return;
    event.preventBaseUIHandler();
    event.preventDefault();
    setHighlight({ ...highlight, isChosen: true });
  };
  const onKey: Record<string, (event: InputKeyEvent) => void> = {
    ArrowDown: markFirstRow,
    Enter: leaveOnEnter,
  };

  return {
    handleKey: (event: InputKeyEvent) => onKey[event.key]?.(event),
    highlightRow: setHighlight,
    isOpen,
    isUnsure,
    setIsOpen: setIsAskedFor,
    type: (text: string) => {
      setHighlight({ ...highlight, isChosen: false });
      type(text);
    },
  };
};

const useFormBlocker = (problem?: string) => {
  const hiddenInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => hiddenInputRef.current?.setCustomValidity(problem ?? ''), [problem]);
  return hiddenInputRef;
};

type TimeListProps = Pick<TimeProps, 'noteFor'> & { field: TimeFieldState; isUnsure: boolean };

const TimeList = ({ field, isUnsure, noteFor }: TimeListProps) => (
  <ComboboxPopup style={{ maxHeight: 'min(var(--available-height), 15rem)' }}>
    <ComboboxList data-unsure={isUnsure ? '' : undefined}>
      {(time: string) => (
        <TimeRow
          isAllowed={field.isAllowed(time)}
          isCenteredWhenPicked={!field.isTyping}
          key={time}
          note={noteFor?.(time)}
          text={field.write(time)}
          time={time}
        />
      )}
    </ComboboxList>
  </ComboboxPopup>
);

const ProblemText = ({ children }: { children?: string }) => (
  <p
    aria-live="polite"
    className="text-destructive-foreground text-xs empty:-mt-2 [[data-slot=field]:has([data-slot=field-error])_&]:hidden"
    data-slot="time-field-problem"
  >
    {children}
  </p>
);

export function TimeField({
  className,
  defaultValue,
  disabled,
  locale,
  max,
  messages,
  min,
  name,
  noteFor,
  onBlur,
  onKeyDown,
  onValueChange,
  problemWith,
  readOnly,
  required,
  step,
  value,
  ...inputProps
}: TimeFieldProps): React.ReactElement {
  const rules = { locale, max, messages, min, problemWith, step };
  const field = useTimeField({ ...rules, defaultValue, onValueChange, value });
  const list = useTimeList(field);
  const hiddenInputRef = useFormBlocker(field.problem);

  return (
    <div
      className={cn('flex w-full min-w-0 flex-col gap-2', className)}
      data-invalid={field.problem ? '' : undefined}
      data-slot="time-field"
    >
      <Combobox
        autoHighlight={field.isTypedTime}
        filter={null}
        inputRef={hiddenInputRef}
        inputValue={field.text}
        items={field.times}
        itemToStringLabel={field.write}
        onInputValueChange={(text, { reason }) => reason === 'input-change' && list.type(text)}
        onItemHighlighted={(time, { reason }) =>
          list.highlightRow({ isChosen: reason !== 'none', time })
        }
        onOpenChange={list.setIsOpen}
        onValueChange={(time, { reason }) => reason !== 'input-clear' && field.settle({ time })}
        open={list.isOpen}
        value={field.time}
        {...{ disabled, name, readOnly, required }}
      >
        <ComboboxInput
          aria-invalid={field.problem ? true : undefined}
          autoComplete="off"
          inputMode={field.isTwelve ? undefined : 'numeric'}
          placeholder={field.write('09:00')}
          {...(list.isUnsure ? { 'aria-activedescendant': undefined } : {})}
          {...inputProps}
          className="tabular-nums"
          onBlur={(event) => {
            onBlur?.(event);
            field.leave();
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            list.handleKey(event);
          }}
          triggerProps={{ 'aria-label': 'Show the times', children: <ClockIcon /> }}
        />
        <TimeList field={field} isUnsure={list.isUnsure} noteFor={noteFor} />
      </Combobox>
      <ProblemText>{field.problem}</ProblemText>
    </div>
  );
}
