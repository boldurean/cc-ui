import type { ReactNode } from 'react';
import { cn } from 'cn';

// Marks where a component page turns from guidelines to the part developers read.
// Not a heading, so the On this page rail groups by it instead of listing it.
export const Part = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="not-prose mt-16 mb-2 flex flex-col gap-1.5 pt-6 shadow-[inset_0_1px_0_var(--color-gray-200)]">
    <p className="text-sm leading-5 font-semibold text-foreground">{title}</p>
    {children ? <div className="text-base leading-6 text-muted-foreground">{children}</div> : null}
  </div>
);

export type ResourceLink = { label: string; href: string; source?: string };
export type ResourceGroup = { title: string; links: readonly ResourceLink[] };

const isExternal = (href: string) => href.startsWith('http');

export const linkClassName =
  'rounded-sm text-docs-ink underline decoration-docs-ink/32 underline-offset-4 outline-none hover:decoration-docs-ink focus-visible:ring-2 focus-visible:ring-ring';

// A link with a source names an API symbol, so it is set in code type, as Apple does.
const ResourceItem = ({ label, href, source }: ResourceLink) => (
  <li className="text-base leading-6 text-muted-foreground">
    <a
      href={href}
      {...(isExternal(href) ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={cn(linkClassName, source && 'font-mono text-sm')}
    >
      {label}
    </a>
    {source ? ` – ${source}` : null}
  </li>
);

// Apple's closing block: a few links per group, one per line, then the page ends.
export const Resources = ({ groups }: { groups: readonly ResourceGroup[] }) => (
  <div className="not-prose my-4 flex flex-col gap-6">
    {groups
      .filter(({ links }) => links.length > 0)
      .map(({ title, links }) => (
        <section key={title} className="flex flex-col gap-2.5">
          <h3 className="text-lg leading-6 font-semibold text-foreground">{title}</h3>
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <ResourceItem key={link.href} {...link} />
            ))}
          </ul>
        </section>
      ))}
  </div>
);
