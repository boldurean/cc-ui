'use client';

import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Tree, TreeItem } from '@/registry/default/ui/tree';

type Value = string | number | boolean | { [key: string]: Value };

const settings: Value = {
  name: 'srv-dub-a4-02',
  network: { address: '10.4.12.2', port: 22, dhcp: false },
  backup: { every: 'day', at: '02:00', keep: { days: 14, months: 6 } },
  alarm: true,
};

const Key = ({ name, text }: { name: string; text?: string }) => (
  <span className="font-mono text-[0.8125rem]">
    {name}
    {text !== undefined && <span className="text-muted-foreground">: {text}</span>}
  </span>
);

const itemsOf = (value: Value, path = ''): React.ReactNode =>
  typeof value === 'object' &&
  Object.entries(value).map(([name, inside]) => {
    const id = `${path}/${name}`;
    const isGroup = typeof inside === 'object';
    return (
      <TreeItem
        end={isGroup ? Object.keys(inside).length : undefined}
        key={id}
        label={<Key name={name} text={isGroup ? undefined : String(inside)} />}
        value={id}
      >
        {itemsOf(inside, id)}
      </TreeItem>
    );
  });

export function Tree17() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Settings of server 2</CardTitle>
      </CardHeader>
      <CardPanel className="min-h-88 px-2 pb-2">
        <Tree aria-label="Settings" canPick={() => false} defaultOpen={['/network', '/backup']}>
          {itemsOf(settings)}
        </Tree>
      </CardPanel>
    </Card>
  );
}
