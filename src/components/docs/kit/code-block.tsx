import { type ComponentProps, type ReactNode, Suspense, useState } from 'react';
import { CopyButton } from '@/components/docs/kit/copy-button';
import { asItArrived, Sleeping } from '@/components/docs/kit/sleeping';
import { late } from '@/lib/late';
import { Button } from '@/registry/default/ui/button';
import { Frame, FramePanel } from '@/registry/default/ui/frame';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { cn } from 'cn';

const lineHeightPx = 20;
const paddingPx = 24;

export const lineCount = (code: string) => code.trimEnd().split('\n').length;

const numbered =
  '[counter-reset:line] [&_.line]:before:mr-3.5 [&_.line]:before:inline-block [&_.line]:before:w-4 [&_.line]:before:text-right [&_.line]:before:text-muted-foreground/64 [&_.line]:before:content-[counter(line)] [&_.line]:before:[counter-increment:line]';

type PreProps = Pick<ComponentProps<'pre'>, 'children' | 'tabIndex'> & { lineNumbers: boolean };

/** The box around the lines of a code block. */
export const Lines = ({ children, tabIndex, lineNumbers }: PreProps) => (
  <pre
    tabIndex={tabIndex}
    data-code=""
    className={cn(
      'w-max min-w-full py-3 font-mono text-[13px] leading-5 text-foreground [&_.line]:min-h-5 [&_.line]:px-3.5 [&_[data-highlighted]]:bg-accent [&_[data-highlighted]]:shadow-[inset_2px_0_0_--theme(--color-muted-foreground/40%)] [&>code]:grid',
      lineNumbers && numbered
    )}
  >
    {children}
  </pre>
);

export type LinesProps = {
  code: string;
  lang: string;
  highlight: readonly number[];
  lineNumbers: boolean;
};

const PlainLines = ({ code, lineNumbers }: Pick<LinesProps, 'code' | 'lineNumbers'>) => (
  <Lines lineNumbers={lineNumbers}>
    <code>
      {code
        .trimEnd()
        .split('\n')
        .map((text, index) => ({ number: index + 1, text }))
        .map(({ number, text }) => (
          <span key={number} className="line">
            {text}
          </span>
        ))}
    </code>
  </Lines>
);

const Highlighted = late(
  async () => (await import('@/components/docs/kit/highlighted')).Highlighted
);

// The server sends the code in its colors, and colored code has nothing to press. So on the first
// page of a visit it stays as it arrived. Other code, or another page, is colored in the browser.
const ColoredLines = (props: LinesProps) => (
  <Sleeping key={props.code} until={asItArrived}>
    <Suspense fallback={<PlainLines code={props.code} lineNumbers={props.lineNumbers} />}>
      <Highlighted {...props} />
    </Suspense>
  </Sleeping>
);

const Fold = ({ lines, onExpand }: { lines: number; onExpand: () => void }) => (
  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-24 items-end justify-center bg-linear-to-b from-background/0 to-background pb-3">
    <Button
      variant="outline"
      size="sm"
      onClick={onExpand}
      className="pointer-events-auto font-sans"
    >
      Show all {lines} lines
    </Button>
  </div>
);

// Highlighted lines with no frame, for parts that draw their own: Anatomy.
export const CodeLines = ({ code, lang = 'tsx' }: { code: string; lang?: string }) => (
  <ColoredLines code={code} lang={lang} highlight={[]} lineNumbers={false} />
);

type CodePanelProps = {
  code: string;
  lang?: string;
  highlight?: readonly number[];
  foldAfter?: number;
  lineNumbers?: boolean;
};

// The white panel of code inside a Frame, as our examples draw their preview. Long lines scroll
// sideways in our ScrollArea, long files fold after twelve lines.
export const CodePanel = ({
  code,
  lang = 'tsx',
  highlight = [],
  foldAfter = 12,
  lineNumbers = true,
}: CodePanelProps) => {
  const [expanded, setExpanded] = useState(false);
  const lines = lineCount(code);
  const folded = !expanded && lines > foldAfter;

  return (
    <FramePanel className="overflow-hidden p-0">
      <div
        className={cn('relative', folded && 'overflow-hidden')}
        style={folded ? { maxHeight: foldAfter * lineHeightPx + paddingPx } : undefined}
      >
        <ScrollArea>
          <ColoredLines code={code} lang={lang} highlight={highlight} lineNumbers={lineNumbers} />
        </ScrollArea>
        {folded ? <Fold lines={lines} onExpand={() => setExpanded(true)} /> : null}
      </div>
    </FramePanel>
  );
};

export type CodeBlockProps = CodePanelProps & { title?: ReactNode; className?: string };

// A titled code block: the title and copy button sit on the Frame, the code in its panel.
export const CodeBlock = ({ title, className, ...panel }: CodeBlockProps) => (
  <Frame data-slot="code-block" className={cn('not-prose', className)}>
    <div className="flex h-9 items-center justify-between gap-3 pr-0.5 pl-2.5">
      <span className="min-w-0 truncate font-mono text-xs leading-4 text-muted-foreground">
        {title ?? panel.lang ?? 'tsx'}
      </span>
      <CopyButton value={panel.code.trimEnd()} />
    </div>
    <CodePanel {...panel} />
  </Frame>
);
