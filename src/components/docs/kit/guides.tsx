import type { ReactNode } from 'react';
import { Sleeping } from '@/components/docs/kit/sleeping';
import { cn } from 'cn';

// Apple's pattern: two equal pictures, don't first, and under each only a mark.
// The guideline sentence above the pair says why, so a caption is optional.
const CrossMark = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" className="shrink-0">
    <circle cx="10" cy="10" r="10" className="fill-gray-400" />
    <path
      d="M6.6 6.6l6.8 6.8M13.4 6.6l-6.8 6.8"
      stroke="white"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const CheckMark = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" className="shrink-0">
    <circle cx="10" cy="10" r="10" className="fill-success" />
    <path
      d="M5.8 10.3l2.8 2.8 5.6-5.8"
      fill="none"
      stroke="white"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const verdicts = {
  do: { label: 'Do', mark: <CheckMark /> },
  dont: { label: "Don't", mark: <CrossMark /> },
} as const;

const alignments = { center: 'justify-center', end: 'justify-end' } as const;

type VerdictProps = { caption?: ReactNode; children: ReactNode; align?: keyof typeof alignments };

const Verdict = ({
  kind,
  caption,
  children,
  align = 'center',
}: VerdictProps & { kind: keyof typeof verdicts }) => {
  const { label, mark } = verdicts[kind];

  return (
    <figure className="m-0 flex min-w-0 flex-col items-center gap-3.5">
      <div className="flex w-full flex-1 rounded-xl bg-muted p-1">
        <div
          className={cn(
            'flex w-full flex-wrap content-center items-center gap-2 rounded-lg border bg-background bg-clip-padding p-6 in-data-grows:content-start in-data-grows:items-start max-sm:px-4',
            alignments[align]
          )}
        >
          {children}
        </div>
      </div>
      {mark}
      <figcaption
        className={caption ? 'text-center text-sm leading-5 text-muted-foreground' : 'sr-only'}
      >
        <span className="sr-only">{label}: </span>
        {caption}
      </figcaption>
    </figure>
  );
};

export const Do = (props: VerdictProps) => <Verdict kind="do" {...props} />;

export const Dont = (props: VerdictProps) => <Verdict kind="dont" {...props} />;

type PairProps = {
  children: ReactNode;
  /** For parts that open, such as an accordion. They start at the top and grow from there. */
  grows?: boolean;
};

// The two pictures are equally high, and the lower one stands in the middle of its own.
export const DoDont = ({ children, grows = false }: PairProps) => (
  <div data-grows={grows ? '' : undefined}>
    <Sleeping className="not-prose my-7 grid gap-5 sm:grid-cols-2">{children}</Sleeping>
  </div>
);
