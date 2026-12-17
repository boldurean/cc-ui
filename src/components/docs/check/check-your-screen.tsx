import { Link } from '@tanstack/react-router';
import { CheckIcon, ChevronRightIcon, LockIcon } from 'lucide-react';
import { type ReactNode, type RefObject, useEffect, useRef, useState } from 'react';
import { advice, say } from '@/components/docs/check/advice';
import { CodeView } from '@/components/docs/check/code-view';
import type { Finding } from '@/components/docs/check/read-code';
import { type Sample, samples } from '@/components/docs/check/samples';
import { Guideline, Stage } from '@/components/docs/check/stage';
import { type Outcome, useReading } from '@/components/docs/check/use-reading';
import { Button, buttonVariants } from '@/registry/default/ui/button';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { cn } from 'cn';

// --- What the rules say ---------------------------------------------------------------------------

const Note = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="flex flex-col gap-1 px-3 pt-3">
    <p className="text-base font-semibold text-foreground">{title}</p>
    <p className="text-sm leading-5 text-muted-foreground">{children}</p>
  </div>
);

const NothingToFix = () => (
  <div className="flex h-full flex-col items-center justify-center gap-4 py-10 text-center">
    <span className="flex size-11 items-center justify-center rounded-full bg-success text-white">
      <CheckIcon aria-hidden="true" className="size-5.5" />
    </span>
    <div className="flex max-w-80 flex-col gap-1">
      <p className="text-base font-semibold text-foreground">Nothing to fix here</p>
      <p className="text-sm leading-5 text-muted-foreground">
        We check eight things that code can show. Whether the screen is easy to use, only people can
        tell.
      </p>
    </div>
    <Link
      to="/docs/$"
      params={{ _splat: 'lint' }}
      className={buttonVariants({ variant: 'outline' })}
    >
      Add these checks to your editor
    </Link>
  </div>
);

const keyOf = ({ rule, line }: Finding) => `${rule}-${line}`;

type RemarksProps = {
  findings: readonly Finding[];
  picked?: Finding;
  onPick: (finding: Finding) => void;
};

const Remarks = ({ findings, picked, onPick }: RemarksProps) => (
  <div className="flex flex-col py-1">
    <p className="px-3 py-2 text-lg font-semibold text-foreground">
      {findings.length === 1 ? '1 thing to fix' : `${findings.length} things to fix`}
    </p>
    <ul className="flex flex-col gap-0.5">
      {findings.map((finding) => {
        const { rule, line, data } = finding;
        const words = advice[rule];
        const isPicked = picked !== undefined && keyOf(picked) === keyOf(finding);

        return words ? (
          <li key={keyOf(finding)}>
            <button
              type="button"
              aria-pressed={isPicked}
              onClick={() => onPick(finding)}
              className="flex w-full cursor-pointer gap-3 rounded-xl px-3 py-2.5 text-left text-sm leading-5 outline-none hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-background aria-pressed:shadow-sm/5"
            >
              <span
                className={cn(
                  'w-5 shrink-0 text-right font-mono text-[13px] tabular-nums',
                  isPicked ? 'text-docs-ink' : 'text-destructive-foreground'
                )}
              >
                <span className="sr-only">Line </span>
                {line}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-foreground">
                  {say(words.title, data)}
                </span>
                <span className="block text-muted-foreground">{say(words.fix, data)}</span>
              </span>
            </button>
          </li>
        ) : null;
      })}
    </ul>
  </div>
);

const notes: Partial<Record<Outcome['kind'], { title: string; text: string }>> = {
  tooLong: {
    title: 'That is more than one screen',
    text: 'We read up to 100,000 characters. Paste one screen at a time.',
  },
  notLoaded: {
    title: 'The checker did not load',
    text: 'Look at your connection, then reload this page.',
  },
  tooSlow: {
    title: 'This takes too long to read',
    text: 'Paste a smaller part of the screen, such as one card or one dialog.',
  },
};

const Verdict = ({ outcome, ...remarks }: RemarksProps & { outcome?: Outcome }) => {
  if (!outcome) return <Note title="Reading your code">The first time takes a moment.</Note>;
  if (outcome.kind === 'unreadable')
    return (
      <Note title={`We can’t read line ${outcome.line}`}>
        Paste a whole file, or whole elements with their closing tags.
      </Note>
    );
  if (outcome.kind === 'read' && outcome.findings.length > 0) return <Remarks {...remarks} />;
  if (outcome.kind === 'read' && outcome.known > 0) return <NothingToFix />;
  if (outcome.kind === 'read')
    return (
      <Note title="No parts we know">
        We read the components of shadcn/ui and CC UI, such as Button, Dialog and Input.
      </Note>
    );
  const note = notes[outcome.kind];
  return note ? <Note title={note.title}>{note.text}</Note> : null;
};

// --- The field ------------------------------------------------------------------------------------

const Samples = ({ onPick }: { onPick: (sample: Sample) => void }) => (
  <div className="flex flex-col gap-1 py-3">
    <p className="px-3.75 text-base font-semibold text-foreground">No code at hand?</p>
    <p className="px-3.75 pb-2 text-sm leading-5 text-muted-foreground">
      Take one of these. It lands in the field, and you can change it there.
    </p>
    <ul className="flex flex-col gap-1">
      {samples.map((sample) => (
        <li key={sample.name}>
          <button
            type="button"
            onClick={() => onPick(sample)}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl border bg-background bg-clip-padding px-3.5 py-2.5 text-left text-sm leading-5 shadow-xs/5 transition-colors outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="min-w-0 flex-1">
              <span className="block font-medium text-foreground">{sample.name}</span>
              <span className="block text-muted-foreground">{sample.about}</span>
            </span>
            <ChevronRightIcon aria-hidden="true" className="size-4 text-muted-foreground" />
          </button>
        </li>
      ))}
    </ul>
  </div>
);

const Bar = ({ isEmpty, onClear }: { isEmpty: boolean; onClear: () => void }) => (
  <>
    <span className="text-sm font-semibold text-foreground">Your code</span>
    {isEmpty ? (
      <span className="ml-auto flex items-center gap-2 pr-2 text-sm text-muted-foreground pointer-coarse:hidden">
        Paste it with
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>V</Kbd>
        </KbdGroup>
      </span>
    ) : (
      <Button variant="ghost" size="sm" className="ml-auto" onClick={onClear}>
        Clear
      </Button>
    )}
  </>
);

const takesText = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.matches('input, textarea') || target.isContentEditable);

// A paste anywhere on the page counts, unless people paste into a field, such as the search.
const usePaste = (onPaste: (text: string) => void) =>
  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const text = event.clipboardData?.getData('text/plain') ?? '';
      if (takesText(event.target) || text.trim() === '') return;
      event.preventDefault();
      onPaste(text);
    };
    document.addEventListener('paste', handlePaste);
    return () => document.removeEventListener('paste', handlePaste);
  }, [onPaste]);

// Not on a touch screen, where the keyboard would come up and cover half of the page.
const putCaretIn = (field: HTMLTextAreaElement | null) => {
  if (window.matchMedia('(pointer: fine)').matches) field?.focus({ preventScroll: true });
};

// The caret waits in the field from the start, as in a search page.
const useCaretAtStart = (field: RefObject<HTMLTextAreaElement | null>) =>
  useEffect(() => {
    if (window.location.hash === '') putCaretIn(field.current);
  }, [field]);

/** The field people paste a screen into, with what our rules say about it. */
export const CheckYourScreen = () => {
  const [code, setCode] = useState('');
  const [pickedKey, setPickedKey] = useState<string>();
  const view = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const outcome = useReading(code);
  usePaste(setCode);
  useCaretAtStart(field);

  const isEmpty = code.trim() === '';
  const findings = outcome?.kind === 'read' ? outcome.findings : [];
  const picked = findings.find((finding) => keyOf(finding) === pickedKey) ?? findings.at(0);
  const guideline = picked ? advice[picked.rule] : undefined;
  const faults = outcome?.kind === 'unreadable' ? [outcome.line] : findings.map(({ line }) => line);

  const put = (text: string) => {
    setCode(text);
    putCaretIn(field.current);
  };
  const pick = (finding: Finding) => {
    setPickedKey(keyOf(finding));
    view.current
      ?.querySelector(`[data-line="${finding.line}"]`)
      ?.scrollIntoView({ block: 'nearest' });
  };

  return (
    <div className="flex flex-col gap-8 max-sm:[--code-height:--spacing(64)]">
      <Stage
        bar={<Bar isEmpty={isEmpty} onClear={() => put('')} />}
        code={
          <CodeView
            ref={view}
            field={field}
            code={code}
            marked={{
              ...Object.fromEntries(faults.map((line) => [line, 'fault' as const])),
              ...(picked ? { [picked.line]: 'now' as const } : {}),
            }}
            onChange={setCode}
          />
        }
        side={
          isEmpty ? (
            <Samples onPick={(sample) => put(sample.code)} />
          ) : (
            <output className="block h-102 @max-3xl:h-auto @max-3xl:max-h-102">
              <ScrollArea scrollFade>
                <Verdict outcome={outcome} findings={findings} picked={picked} onPick={pick} />
              </ScrollArea>
            </output>
          )
        }
        under={guideline ? <Guideline {...guideline} /> : null}
      />
      <p className="flex items-center gap-2.5 text-sm text-muted-foreground @3xl:px-4">
        <LockIcon aria-hidden="true" className="size-4 shrink-0" />
        Your code stays in your browser. We read it, and never run it or send it anywhere.
      </p>
    </div>
  );
};
