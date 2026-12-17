import type { ChangeEvent, Ref } from 'react';
import { type Kind, tokensOf } from '@/components/docs/check/tokens';
import { cn } from 'cn';

// GitHub's own pair of colors, as everywhere else in the docs.
const colors: Record<Kind, string> = {
  plain: '',
  tag: 'text-[#005cc5] dark:text-[#79b8ff]',
  attribute: 'text-[#6f42c1] dark:text-[#b392f0]',
  string: 'text-[#032f62] dark:text-[#9ecbff]',
  keyword: 'text-[#d73a49] dark:text-[#f97583]',
  comment: 'text-[#6a737d]',
};

export type Mark = 'fault' | 'now' | 'fixed';

const marks: Record<Mark, { line: string; number: string; sign: string }> = {
  fault: { line: '', number: 'text-destructive-foreground', sign: 'bg-destructive' },
  now: {
    line: 'bg-primary/6 dark:bg-docs-ink/12',
    number: 'text-docs-ink',
    sign: 'bg-primary dark:bg-docs-ink',
  },
  fixed: { line: '', number: 'text-muted-foreground/72', sign: 'bg-success' },
};

type Span = { start: number; end: number };
type LineProps = { text: string; number: number; mark?: Mark; typed?: Span; caret?: number };

const isIn = (at: number, { start, end }: Span) => at >= start && at < end;

// Words that were just typed stand on green, and the caret after the last of them.
const Letters = ({ text, typed, caret }: Pick<LineProps, 'text' | 'typed' | 'caret'>) => {
  const cuts = [typed?.start, typed?.end, caret].filter((cut) => cut !== undefined);
  const pieces = tokensOf(text).flatMap(({ at, kind, text: words }) => {
    const edges = [
      at,
      ...cuts.filter((cut) => cut > at && cut < at + words.length),
      at + words.length,
    ]
      .toSorted((a, b) => a - b)
      .filter((edge, index, all) => edge !== all[index - 1]);
    return edges.slice(0, -1).map((from, index) => ({
      from,
      kind,
      words: text.slice(from, edges[index + 1]),
    }));
  });
  const bar = (
    <span className="-mx-px inline-block h-4.5 w-0.5 bg-primary align-middle dark:bg-docs-ink" />
  );

  return (
    <>
      {pieces.map(({ from, kind, words }) => (
        <span
          key={from}
          className={cn(colors[kind], typed && isIn(from, typed) && 'bg-success/16')}
        >
          {from === caret ? bar : null}
          {words}
        </span>
      ))}
      {caret === text.length ? bar : null}
    </>
  );
};

const Line = ({ text, number, mark, typed, caret }: LineProps) => {
  const look = mark ? marks[mark] : undefined;

  return (
    <span data-line={number} className={cn('flex h-6 items-center pr-4', look?.line)}>
      <span className="flex w-6 shrink-0 justify-center">
        <span className={cn('size-1.5 rounded-full', look?.sign)} />
      </span>
      <span
        className={cn(
          'w-6 shrink-0 pr-1 text-right tabular-nums',
          look?.number ?? 'text-muted-foreground/64'
        )}
      >
        {number}
      </span>
      <span className="pl-3">
        <Letters text={text} typed={typed} caret={caret} />
      </span>
    </span>
  );
};

type CodeViewProps = {
  ref?: Ref<HTMLDivElement>;
  field?: Ref<HTMLTextAreaElement>;
  code: string;
  /** Line numbers to their marks. */
  marked?: Partial<Record<number, Mark>>;
  typed?: Span;
  caret?: number;
  /** Makes it a field. People type over the colored lines, which follow every key. */
  onChange?: (code: string) => void;
};

/** Code with line numbers and marks. A span of letters counts from the start of the whole code. */
export const CodeView = ({
  ref,
  field,
  code,
  marked = {},
  typed,
  caret,
  onChange,
}: CodeViewProps) => {
  const lines = code.split('\n').reduce<readonly { text: string; from: number }[]>((all, text) => {
    const last = all.at(-1);
    return [...all, { text, from: last ? last.from + last.text.length + 1 : 0 }];
  }, []);

  return (
    <div
      ref={ref}
      className="relative min-h-[calc(var(--code-height,--spacing(102))-4px)] w-max min-w-full py-3 font-mono text-[13px] leading-6 text-foreground"
    >
      {/* Neither pre nor code: the docs give both a look of their own. */}
      <div aria-hidden={onChange !== undefined} className="grid whitespace-pre">
        {lines.map(({ text, from }, index) => (
          <Line
            key={from}
            text={text}
            number={index + 1}
            mark={marked[index + 1]}
            typed={typed && { start: typed.start - from, end: typed.end - from }}
            caret={
              caret !== undefined && caret >= from && caret <= from + text.length
                ? caret - from
                : undefined
            }
          />
        ))}
      </div>
      {onChange ? (
        <textarea
          ref={field}
          aria-label="Code of your screen"
          placeholder="Paste the code of a screen here"
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          className="absolute inset-0 resize-none overflow-hidden bg-transparent py-3 pr-4 pl-15 whitespace-pre text-transparent caret-foreground outline-none placeholder:text-muted-foreground selection:bg-primary/16"
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => onChange(event.target.value)}
          spellCheck={false}
          value={code}
          wrap="off"
        />
      ) : null}
    </div>
  );
};
