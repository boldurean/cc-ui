'use client';

import { Building2Icon, HardDriveIcon, ServerIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardDescription, CardFooter, CardPanel } from '@/registry/default/ui/card';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

const sites = [
  { name: 'Dublin', racks: [{ name: 'Rack A4', servers: ['Server 1', 'Server 2'] }] },
  {
    name: 'Leeds',
    racks: [
      { name: 'Rack B4', servers: ['Server 5', 'Server 6'] },
      { name: 'Rack B5', servers: ['Server 7', 'Server 8'] },
    ],
  },
  { name: 'Cork', racks: [{ name: 'Rack C1', servers: ['Server 9'] }] },
];

const failed = 'Server 7';
const wayToFailed = ['Leeds', 'Rack B5'];

// The dot stands on every closed and open branch with the problem somewhere inside.
const Problem = () => (
  <span className="ms-2 inline-block size-1.5 rounded-full bg-destructive align-middle">
    <span className="sr-only">, a problem inside</span>
  </span>
);

const Name = ({ name }: { name: string }) => (
  <>
    {name}
    {[...wayToFailed, failed].includes(name) && <Problem />}
  </>
);

export function Tree11() {
  const [open, setOpen] = useState(['Dublin', 'Rack A4']);
  const [value, setValue] = useState('');

  const showProblem = () => {
    setOpen([...new Set([...open, ...wayToFailed])]);
    setValue(failed);
  };

  return (
    <Card className="w-full max-w-sm">
      <CardPanel className="min-h-90 p-2">
        <Tree
          aria-label="Servers"
          onOpenChange={setOpen}
          onValueChange={setValue}
          open={open}
          value={value}
        >
          {sites.map((site) => (
            <TreeItem
              icon={<Building2Icon />}
              key={site.name}
              label={<Name name={site.name} />}
              value={site.name}
            >
              {site.racks.map((rack) => (
                <TreeItem
                  icon={<ServerIcon />}
                  key={rack.name}
                  label={<Name name={rack.name} />}
                  value={rack.name}
                >
                  {rack.servers.map((server) => (
                    <TreeItem
                      icon={<HardDriveIcon />}
                      key={server}
                      label={<Name name={server} />}
                      value={server}
                    />
                  ))}
                </TreeItem>
              ))}
            </TreeItem>
          ))}
        </Tree>
      </CardPanel>
      <CardFooter>
        <CardDescription className="flex-1 ps-3">1 server does not answer</CardDescription>
        <Button onClick={showProblem} variant="outline">
          Show it
        </Button>
      </CardFooter>
    </Card>
  );
}
