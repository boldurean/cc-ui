import { WarehouseIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const people = [
  {
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
    initials: 'VB',
    name: 'Vasilii Boldurean',
    note: 'Site lead',
  },
  {
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    initials: 'TC',
    name: 'Tim Collins',
    note: 'Field engineer',
  },
  {
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    initials: 'ML',
    name: 'Michael Lever',
    note: 'Service desk',
  },
];

const parts = [
  { name: 'Patch cable, 3 m', note: '340 left' },
  { name: 'Rail kit, 1U', note: '18 left' },
  { name: 'Network jack', note: '96 left' },
];

const papers = [
  { name: 'Lease', note: 'Until June 2029' },
  { name: 'Fire plan', note: 'Checked 2 December' },
  { name: 'Map of the racks', note: 'Changed today' },
];

type RowProps = { children?: ReactNode; name: string; note: string };

const Row = ({ children, name, note }: RowProps) => (
  <li className="flex h-13 items-center gap-3 border-t px-4 text-sm first:border-t-0">
    {children}
    <p className="min-w-0 flex-1 truncate font-medium">{name}</p>
    <p className="shrink-0 text-muted-foreground">{note}</p>
  </li>
);

type SectionProps = { children: ReactNode; count: string; showAll: string; value: string };

const Section = ({ children, count, showAll, value }: SectionProps) => (
  <TabsPanel value={value}>
    <ul>{children}</ul>
    <div className="flex h-11 items-center justify-between gap-4 border-t ps-4 pe-1.5">
      <p className="text-muted-foreground text-sm">{count}</p>
      <Button aria-label={showAll} size="sm" variant="ghost">
        Show all
      </Button>
    </div>
  </TabsPanel>
);

const SiteHeader = () => (
  <div className="flex items-center gap-3 p-4 pb-2">
    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
      <WarehouseIcon aria-hidden="true" className="size-5" />
    </span>
    <div className="min-w-0 flex-1">
      <p className="font-heading font-semibold text-xl leading-6">Dublin</p>
      <p className="text-muted-foreground text-xs leading-4">
        8 Dock Road<span className="@sm:hidden">, open until 16:00</span>
      </p>
    </div>
    <p className="@max-sm:hidden text-muted-foreground text-sm">Open until 16:00</p>
  </div>
);

export function Tabs20() {
  return (
    <div className="@container w-full max-w-md rounded-2xl border bg-background">
      <SiteHeader />
      <Tabs className="gap-0" defaultValue="people">
        <div className="border-b px-1.5">
          <TabsList aria-label="Dublin" variant="underline">
            <TabsTab value="stock">Stock</TabsTab>
            <TabsTab value="people">People</TabsTab>
            <TabsTab value="papers">Papers</TabsTab>
          </TabsList>
        </div>
        <Section count="3 of 86 parts" showAll="Show all parts" value="stock">
          {parts.map((part) => (
            <Row key={part.name} {...part} />
          ))}
        </Section>
        <Section count="3 of 11 people" showAll="Show all people" value="people">
          {people.map(({ color, initials, name, note }) => (
            <Row key={name} name={name} note={note}>
              <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
                <AvatarFallback className={`text-[.625rem] ${color}`}>{initials}</AvatarFallback>
              </Avatar>
            </Row>
          ))}
        </Section>
        <Section count="3 of 7 papers" showAll="Show all papers" value="papers">
          {papers.map((paper) => (
            <Row key={paper.name} {...paper} />
          ))}
        </Section>
      </Tabs>
    </div>
  );
}
