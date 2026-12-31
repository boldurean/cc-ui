import { ChevronRightIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { DocLink } from '@/components/docs/kit/doc-link';
import { principlePictures } from '@/components/docs/kit/principle-pictures';
import { cn } from 'cn';

const word =
  '[&>h2]:m-0 [&>h2]:text-4xl [&>h2]:leading-11 [&>h2]:font-bold [&>h2]:tracking-[-0.025em] lg:[&>h2]:row-span-2 lg:[&>h2]:text-[44px] lg:[&>h2]:leading-12';
const inOneLine =
  '[&>p:first-of-type]:text-xl [&>p:first-of-type]:leading-6.5 [&>p:first-of-type]:tracking-[-0.01em] lg:[&>p:first-of-type]:pt-2.5 lg:[&>p:first-of-type]:text-[22px] lg:[&>p:first-of-type]:leading-7';

export const Principle = ({ children }: { children: ReactNode }) => (
  <section
    className={cn(
      'mt-14 grid gap-y-2 lg:mt-16 lg:grid-cols-[15.75rem_minmax(0,1fr)] lg:[&>p]:col-start-2',
      word,
      inOneLine
    )}
  >
    {children}
  </section>
);

export const PrinciplePicture = ({ of }: { of: keyof typeof principlePictures }) => (
  <div
    aria-hidden="true"
    className="@container my-5 rounded-2xl bg-muted text-foreground lg:my-7"
    inert
  >
    {principlePictures[of]}
  </div>
);

export const RuleLinks = ({ children }: { children: ReactNode }) => (
  <div className="mb-18 lg:mb-26">
    <ul className="grid gap-x-6 gap-y-3 lg:grid-cols-3">{children}</ul>
  </div>
);

export type RuleLinkProps = { href: string; children: ReactNode };

export const RuleLink = ({ href, children }: RuleLinkProps) => (
  <li className="border-t pt-3">
    <DocLink
      className="group/rule flex items-center justify-between gap-1.5 text-sm leading-5 font-medium text-foreground no-underline"
      href={href}
    >
      {children}
      <ChevronRightIcon
        aria-hidden="true"
        className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 group-hover/rule:translate-x-0.5 motion-reduce:transition-none"
      />
    </DocLink>
  </li>
);
