'use client';

import { useState } from 'react';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';
import { Textarea } from '@/registry/default/ui/textarea';

type Server = { name: string; site: string; state: string };

const servers: Server[] = [
  { name: 'SR-110', site: 'Dublin', state: 'running' },
  { name: 'SR-118', site: 'Dublin', state: 'off' },
  { name: 'SR-220', site: 'Leeds', state: 'running' },
  { name: 'SR-305', site: 'Cork', state: 'running' },
  { name: 'SR-440', site: 'Dublin', state: 'running' },
  { name: 'SR-512', site: 'Leeds', state: 'off' },
];

// One rule in each line, such as site = Dublin. Half a rule does not count yet.
const rulesIn = (text: string) =>
  text
    .toLowerCase()
    .split('\n')
    .map((line) => line.split('=').map((part) => part.trim()))
    .map(([name = '', value = '']) => ({ name, value }))
    .filter(({ name, value }) => name !== '' && value !== '');

const fits = (server: Server, rules: ReturnType<typeof rulesIn>) => {
  const facts: Record<string, string> = server;
  return rules.every(({ name, value }) => facts[name]?.toLowerCase().startsWith(value) ?? false);
};

export function Resizable10() {
  const query = useResizablePanel({ defaultSize: 104, maxSize: 180, minSize: 64 });
  const [text, setText] = useState('site = Dublin\nstate = running');
  const rules = rulesIn(text);
  const found = servers.filter((server) => fits(server, rules));

  return (
    <ResizablePanelGroup className="h-84" orientation="vertical">
      <ResizablePanel panel={query}>
        <Textarea
          aria-label="Rules for the list"
          className="min-h-0 flex-1 *:h-full *:resize-none *:px-5 *:py-4 *:font-mono *:text-base *:leading-6 sm:*:text-[0.8125rem]"
          onChange={({ target }) => setText(target.value)}
          spellCheck={false}
          unstyled
          value={text}
        />
      </ResizablePanel>
      <ResizableHandle aria-label="Height of the rules" panel={query} />
      <ResizablePanel minSize={120}>
        <ScrollArea className="flex-1">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="ps-5">Server</TableHead>
                <TableHead>Site</TableHead>
                <TableHead className="pe-5">State</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {found.map(({ name, site, state }) => (
                <TableRow key={name}>
                  <TableCell className="ps-5 font-medium">{name}</TableCell>
                  <TableCell>{site}</TableCell>
                  <TableCell className="pe-5">{state}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <p aria-live="polite" className="px-5 py-3 text-muted-foreground text-sm">
            {found.length} of {servers.length} servers
          </p>
        </ScrollArea>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
