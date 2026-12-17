'use client';

import { SearchIcon, TriangleAlertIcon, XIcon } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const people = {
  AK: {
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
    name: 'Anton Klymko',
  },
  TC: {
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    name: 'Tim Collins',
  },
  VB: {
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
    name: 'Vasilii Boldurean',
  },
};

type Entry = {
  kind: 'alerts' | 'changes' | 'logins';
  note: string;
  title: string;
  when: string;
  who?: keyof typeof people;
};

const entries: Entry[] = [
  {
    kind: 'changes',
    note: 'Port 443 is open for Hall 2',
    title: 'Rule 14 changed',
    when: 'Today, 9:12',
    who: 'TC',
  },
  {
    kind: 'logins',
    note: 'From Hall 2',
    title: 'Tim Collins logged in',
    when: 'Today, 9:04',
    who: 'TC',
  },
  {
    kind: 'alerts',
    note: '40 wrong passwords in 5 minutes',
    title: 'Guest network is locked',
    when: 'Today, 8:52',
  },
  {
    kind: 'changes',
    note: 'Backups to Leeds may run from 2:00, before that 1:00',
    title: 'Rule 22 changed',
    when: 'Today, 8:40',
    who: 'VB',
  },
  {
    kind: 'logins',
    note: 'From the front office',
    title: 'Vasilii Boldurean logged in',
    when: 'Today, 8:31',
    who: 'VB',
  },
  {
    kind: 'alerts',
    note: 'For 6 minutes, fine again',
    title: 'Line to Cork was slow',
    when: 'Today, 6:30',
  },
  {
    kind: 'changes',
    note: 'For the new server in rack B4',
    title: 'Port 5 turned on',
    when: 'Yesterday, 16:25',
    who: 'AK',
  },
  {
    kind: 'logins',
    note: 'From Rack B4',
    title: 'Anton Klymko logged in',
    when: 'Yesterday, 16:12',
    who: 'AK',
  },
  {
    kind: 'alerts',
    note: 'Hall 2, port 12, kept out',
    title: 'Unknown device',
    when: 'Yesterday, 14:10',
  },
  {
    kind: 'changes',
    note: 'Old guest network, last used in May',
    title: 'Rule 9 removed',
    when: 'Yesterday, 11:05',
    who: 'TC',
  },
  {
    kind: 'logins',
    note: 'From Hall 1',
    title: 'Tim Collins logged in',
    when: 'Yesterday, 10:50',
    who: 'TC',
  },
  {
    kind: 'alerts',
    note: 'For 2 minutes, fine again',
    title: 'Line to Leeds was off',
    when: 'Yesterday, 3:15',
  },
];

const views = [
  { label: 'All', value: 'all', word: 'entries' },
  { label: 'Alerts', value: 'alerts', word: 'alerts' },
  { label: 'Changes', value: 'changes', word: 'changes' },
  { label: 'Logins', value: 'logins', word: 'logins' },
];

const has = ({ note, title }: Entry, words: string) =>
  `${title} ${note}`.toLowerCase().includes(words.toLowerCase());

const Sign = ({ who }: Pick<Entry, 'who'>) =>
  who === undefined ? (
    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-warning/12 text-warning-foreground">
      <TriangleAlertIcon aria-hidden="true" className="size-3.5" />
      <span className="sr-only">Alert</span>
    </span>
  ) : (
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className={`text-[.625rem] ${people[who].color}`}>{who}</AvatarFallback>
    </Avatar>
  );

const EntryRow = ({ kind, note, title, when, who }: Entry) => (
  <li className="relative flex min-h-13 items-center gap-3 border-t px-4 py-1.5 first:border-t-0">
    <Sign who={who} />
    <div className="min-w-0 flex-1">
      <p className="font-medium text-sm leading-5">
        {title}
        {kind === 'changes' && who && <span className="sr-only"> by {people[who].name}</span>}
      </p>
      <p className="text-muted-foreground text-xs leading-4">{note}</p>
      <p className="text-muted-foreground text-xs leading-4 @md:hidden">{when}</p>
    </div>
    <p className="shrink-0 text-muted-foreground text-sm tabular-nums @max-md:hidden">{when}</p>
  </li>
);

type SearchProps = { label: string; onSearch: (query: string) => void; query: string };

const Search = ({ label, onSearch, query }: SearchProps) => {
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const clear = () => {
    onSearch('');
    field.current?.focus();
  };

  return (
    <div className="flex h-11 items-center gap-3 rounded-t-[calc(var(--radius-xl)-1px)] border-b px-4 text-base has-[input:focus-visible]:inset-ring-2 has-[input:focus-visible]:inset-ring-ring sm:text-sm">
      <label
        className="relative flex w-7 shrink-0 justify-center text-muted-foreground"
        htmlFor={id}
      >
        <SearchIcon aria-hidden="true" className="size-4" />
        <span className="sr-only">{label}</span>
      </label>
      <Input
        className="min-w-0 flex-1 **:[input]:px-0"
        id={id}
        onValueChange={onSearch}
        placeholder={label}
        ref={field}
        type="search"
        unstyled
        value={query}
      />
      {query !== '' && (
        <Button
          aria-label="Clear search"
          className="-me-1.5"
          onClick={clear}
          size="icon-xs"
          variant="ghost"
        >
          <XIcon aria-hidden="true" />
        </Button>
      )}
    </div>
  );
};

type View = (typeof views)[number];

// Each tab has a search of its own. It starts empty again when people come back.
const Log = ({ value, word }: View) => {
  const [query, setQuery] = useState('');
  const words = query.trim();
  const all = entries.filter(({ kind }) => value === 'all' || kind === value);
  const found = all.filter((entry) => has(entry, words));

  return (
    <>
      <FramePanel className="overflow-hidden p-0">
        <Search label={`Find in ${word}`} onSearch={setQuery} query={query} />
        <ScrollArea className="h-52 @max-md:h-68" scrollFade>
          {found.length === 0 ? (
            <p className="px-4 py-8 text-center text-muted-foreground text-sm">
              No {word} with “{words}”
            </p>
          ) : (
            <ul>
              {found.map((entry) => (
                <EntryRow key={entry.when} {...entry} />
              ))}
            </ul>
          )}
        </ScrollArea>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 px-4 py-3 text-muted-foreground text-sm">
        <p aria-live="polite" className="tabular-nums">
          {words === ''
            ? `${all.length} ${word} since yesterday`
            : `${found.length} of ${all.length} ${word}`}
        </p>
        <p className="@max-md:hidden">Kept for 90 days</p>
      </FrameFooter>
    </>
  );
};

export function Tabs28() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <Tabs className="gap-0" defaultValue="changes">
        <FrameHeader className="min-h-11 flex-row items-center justify-between gap-x-4 gap-y-2.5 py-1 ps-4 pe-2 @max-md:flex-col @max-md:items-stretch @max-md:px-1 @max-md:pt-2.5 @max-md:pb-2">
          <FrameTitle className="@max-md:px-3" id="firewall-log">
            Firewall log, Dublin
          </FrameTitle>
          <TabsList aria-labelledby="firewall-log" className="@max-md:min-w-full" size="sm">
            {views.map(({ label, value }) => (
              <TabsTab key={value} value={value}>
                {label}
              </TabsTab>
            ))}
          </TabsList>
        </FrameHeader>
        {views.map((view) => (
          <TabsPanel key={view.value} value={view.value}>
            <Log {...view} />
          </TabsPanel>
        ))}
      </Tabs>
    </Frame>
  );
}
