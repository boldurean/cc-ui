import { Link } from '@tanstack/react-router';
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps } from 'react';
import { LastVisit, NewMark, PullLink } from '@/components/docs/changes';
import { Anatomy } from '@/components/docs/kit/anatomy';
import { Callout } from '@/components/docs/kit/callout';
import { Checks } from '@/components/docs/kit/checks';
import { Choice, Choices } from '@/components/docs/kit/choices';
import { CodeBlock } from '@/components/docs/kit/code-block';
import { CopyButton } from '@/components/docs/kit/copy-button';
import { nodeText } from '@/components/docs/kit/node-text';
import { Palette, Roles } from '@/components/docs/kit/colors';
import { GuidelineSwitch } from '@/components/docs/kit/guideline-switch';
import { Do, DoDont, Dont } from '@/components/docs/kit/guides';
import { Install } from '@/components/docs/kit/install';
import { snippetSource, toInstallCode } from '@/components/docs/kit/sources';
import { linkClassName, Part, Resources } from '@/components/docs/kit/sections';
import { Step, Steps } from '@/components/docs/kit/steps';
import { AliasesTable, PrimitivesTable } from '@/components/docs/kit/primitive-tables';
import { AttributesTable, FactsTable, PropsTable } from '@/components/docs/kit/tables';
import { Scene, Scenes, Task } from '@/components/docs/scenes';
import { Demo, Example } from '@/components/example';
import { cn } from 'cn';
import { Button } from '@/registry/default/ui/button';
import { Frame, FramePanel } from '@/registry/default/ui/frame';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';
import { AnchoredToastProvider, ToastProvider } from '@/registry/default/ui/toast';

type SnippetProps = { name: string; title?: string; highlight?: readonly number[] };

const Snippet = ({ name, title, highlight }: SnippetProps) => (
  <CodeBlock
    title={title ?? `${name}.tsx`}
    code={toInstallCode(snippetSource(name) ?? '')}
    highlight={highlight}
    className="my-4"
  />
);

// A heading links to itself, so people can copy a link to the part they are reading.
// The # shows on hover and keyboard focus.
type AnchoredProps = ComponentProps<'h2'> & { as: 'h2' | 'h3' };

const Anchored = ({ as: Tag, id, className, children, ...props }: AnchoredProps) => (
  <Tag id={id} className={cn('group scroll-mt-6', className)} {...props}>
    <a
      href={`#${id}`}
      className="rounded-sm outline-none after:ml-2 after:text-muted-foreground/0 after:content-['#'] group-hover:after:text-muted-foreground/64 focus-visible:ring-2 focus-visible:ring-ring focus-visible:after:text-muted-foreground/64"
    >
      {children}
    </a>
  </Tag>
);

const H2 = ({ className, ...props }: ComponentProps<'h2'>) => (
  <Anchored
    as="h2"
    {...props}
    className={cn(
      'mt-12 mb-3.5 text-[22px] leading-7 font-semibold text-foreground first:mt-0',
      className
    )}
  />
);

const H3 = ({ className, ...props }: ComponentProps<'h3'>) => (
  <Anchored
    as="h3"
    {...props}
    className={cn('mt-8 mb-2.5 text-lg leading-6 font-semibold text-foreground', className)}
  />
);

// Links into the docs stay in the app. Everything else is a plain link.
const A = ({ href = '', className, children, ...props }: ComponentProps<'a'>) => {
  const [path, hash] = href.split('#');
  if (!path?.startsWith('/docs'))
    return (
      <a href={href} className={cn(linkClassName, className)} {...props}>
        {children}
      </a>
    );

  return (
    <Link
      to="/docs/$"
      params={{ _splat: path.replace(/^\/docs\/?/, '') }}
      hash={hash}
      className={cn(linkClassName, className)}
      {...props}
    >
      {children}
    </Link>
  );
};

// A code block in the text gets the frame of the examples: its label and a copy button above,
// the code in a white panel below. The label is the fence's title, such as ```bash title="Terminal".
// Fumadocs also passes a language icon as an SVG string, which must not reach the DOM.
type PreProps = ComponentProps<'pre'> & { icon?: string };

const Pre = ({ title, icon: _icon, className, children, ...props }: PreProps) => (
  <Frame data-slot="code-block" className="not-prose my-4">
    <div className="flex h-9 items-center justify-between gap-3 pr-0.5 pl-2.5">
      <span className="min-w-0 truncate font-mono text-xs leading-4 text-muted-foreground">
        {title ?? 'Code'}
      </span>
      <CopyButton value={nodeText(children).trimEnd()} />
    </div>
    <FramePanel className="overflow-hidden p-0">
      <ScrollArea>
        <pre {...props} className={cn('p-3.5 font-mono text-[13px] leading-5', className)}>
          {children}
        </pre>
      </ScrollArea>
    </FramePanel>
  </Frame>
);

// A markdown table gets the same parts as PropsTable and FactsTable, so its rows, edges and
// headings match every other table in the docs.
const MdxTable = (props: ComponentProps<'table'>) => (
  <Frame className="not-prose my-4">
    <Table variant="card" {...props} />
  </Frame>
);

const MdxHead = ({ className, ...props }: ComponentProps<'th'>) => (
  <TableHead scope="col" className={cn('text-start', className)} {...props} />
);

const MdxCell = ({ className, ...props }: ComponentProps<'td'>) => (
  <TableCell
    className={cn('align-top text-sm leading-5 whitespace-normal', className)}
    {...props}
  />
);

const Hr = (props: ComponentProps<'hr'>) => <hr {...props} className="my-10 border-t" />;

export const getMDXComponents = (components?: MDXComponents) =>
  ({
    h2: H2,
    h3: H3,
    a: A,
    pre: Pre,
    table: MdxTable,
    thead: TableHeader,
    tbody: TableBody,
    tr: TableRow,
    th: MdxHead,
    td: MdxCell,
    hr: Hr,
    Button,
    Demo,
    Example,
    Scenes,
    Task,
    Scene,
    Snippet,
    Install,
    Callout,
    PropsTable,
    AttributesTable,
    PrimitivesTable,
    AliasesTable,
    FactsTable,
    Anatomy,
    Part,
    Resources,
    Do,
    Dont,
    DoDont,
    Steps,
    Step,
    Palette,
    Roles,
    GuidelineSwitch,
    Checks,
    Choices,
    Choice,
    LastVisit,
    NewMark,
    PullLink,
    // The Toast page mounts both providers for its live examples.
    ToastProvider,
    AnchoredToastProvider,
    ...components,
  }) satisfies MDXComponents;

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
