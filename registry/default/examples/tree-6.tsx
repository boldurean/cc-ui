'use client';

import { SearchIcon, ServerIcon } from 'lucide-react';
import { useState } from 'react';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

const racks = [
  { name: 'Rack A4', servers: ['srv-mail-01', 'srv-mail-02', 'srv-files-01'] },
  { name: 'Rack A5', servers: ['srv-files-02', 'srv-print-01'] },
  { name: 'Rack B1', servers: ['srv-backup-01', 'srv-mail-03'] },
];

const everyRack = racks.map(({ name }) => name);

const Found = ({ text, word }: { text: string; word: string }) => {
  const at = text.indexOf(word);
  if (word === '' || at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="-mx-0.5 rounded-sm bg-warning/32 px-0.5 text-foreground">{word}</mark>
      {text.slice(at + word.length)}
    </>
  );
};

export function Tree6() {
  const [typed, setTyped] = useState('mail');
  const [open, setOpen] = useState(['Rack A4']);
  const word = typed.trim().toLowerCase();
  const found = racks
    .map(({ name, servers }) => ({ name, servers: servers.filter((one) => one.includes(word)) }))
    .filter(({ servers }) => servers.length > 0);
  const count = found.flatMap(({ servers }) => servers).length;

  return (
    <Card className="w-full max-w-sm">
      <CardPanel className="flex min-h-92 flex-col gap-2 p-2">
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Find a server"
            onChange={({ target }) => setTyped(target.value)}
            placeholder="Find a server"
            type="search"
            value={typed}
          />
        </InputGroup>
        {/* While people search, every rack with a match stands open. */}
        <Tree
          aria-label="Servers"
          canPick={(value) => !everyRack.includes(value)}
          onOpenChange={setOpen}
          open={word === '' ? open : everyRack}
        >
          {found.map(({ name, servers }) => (
            <TreeItem
              end={servers.length}
              icon={<ServerIcon />}
              key={name}
              label={name}
              value={name}
            >
              {servers.map((server) => (
                <TreeItem key={server} label={<Found text={server} word={word} />} value={server} />
              ))}
            </TreeItem>
          ))}
        </Tree>
        <p aria-live="polite" className="mt-auto px-2 pb-1 text-muted-foreground text-sm">
          {count === 0 ? `No server has “${typed}” in its name` : `${count} servers`}
        </p>
      </CardPanel>
    </Card>
  );
}
