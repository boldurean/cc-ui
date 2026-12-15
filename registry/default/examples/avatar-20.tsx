import { ChevronLeftIcon } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Card, CardDescription, CardTitle } from '@/registry/default/ui/card';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const sections = [
  {
    name: 'About',
    facts: [
      { term: 'Site', value: 'Dublin' },
      { term: 'Phone', value: 'Extension 214' },
      { term: 'Email', value: 'michael.lever@example.com' },
    ],
  },
  {
    name: 'Orders',
    facts: [
      { term: '12 docking stations', value: 'Needs a yes' },
      { term: '2 laptops', value: 'On their way' },
      { term: '4 monitors', value: 'Received' },
    ],
  },
  {
    name: 'Hours',
    facts: [
      { term: 'Weekdays', value: '14:00 – 22:00' },
      { term: 'Saturday', value: '10:00 – 14:00' },
      { term: 'Sunday', value: 'Off' },
    ],
  },
];

type Facts = (typeof sections)[number]['facts'];

const FactList = ({ facts }: { facts: Facts }) => (
  <dl className="flex flex-col gap-3 text-sm">
    {facts.map(({ term, value }) => (
      <div className="flex justify-between gap-4" key={term}>
        <dt className="shrink-0 text-muted-foreground">{term}</dt>
        <dd className="min-w-0 truncate tabular-nums">{value}</dd>
      </div>
    ))}
  </dl>
);

const Person = () => (
  <div className="flex items-center gap-4 px-5 pt-3 pb-4">
    <Avatar aria-hidden="true" className="font-semibold [--avatar-size:--spacing(14)]">
      <AvatarFallback className="bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300">
        ML
      </AvatarFallback>
    </Avatar>
    <div className="min-w-0">
      <CardTitle className="text-xl leading-7">Michael Lever</CardTitle>
      <CardDescription>Service desk, floor 2</CardDescription>
    </div>
  </div>
);

export function Avatar20() {
  return (
    <Card className="w-full max-w-82">
      <div className="px-3 pt-3">
        <Button className="font-normal text-muted-foreground" size="sm" variant="ghost">
          <ChevronLeftIcon aria-hidden="true" />
          People
        </Button>
      </div>
      <Person />
      <Tabs className="gap-0" defaultValue="About">
        <div className="border-b px-2.5">
          <TabsList aria-label="Michael Lever" variant="underline">
            {sections.map(({ name }) => (
              <TabsTab key={name} value={name}>
                {name}
              </TabsTab>
            ))}
          </TabsList>
        </div>
        {sections.map(({ facts, name }) => (
          <TabsPanel className="p-5" key={name} value={name}>
            <FactList facts={facts} />
          </TabsPanel>
        ))}
      </Tabs>
    </Card>
  );
}
