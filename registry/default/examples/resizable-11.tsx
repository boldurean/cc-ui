'use client';

import { useState } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from '@/registry/default/ui/resizable';

const firstServer = { name: 'srv-dub-a4-02', address: '10.4.12.2', port: '22' };

type Server = typeof firstServer;

const fields: readonly { key: keyof Server; label: string }[] = [
  { key: 'name', label: 'Name' },
  { key: 'address', label: 'Address' },
  { key: 'port', label: 'Port' },
];

const fileOf = ({ name, address, port }: Server) =>
  `server:
  name: ${name}
  address: ${address}
  port: ${port}
backup:
  every: day
  at: "02:00"`;

export function Resizable11() {
  const form = useResizablePanel({ defaultSize: 300, maxSize: 420, minSize: 220 });
  const [server, setServer] = useState(firstServer);

  return (
    <ResizablePanelGroup>
      <ResizablePanel className="gap-4 p-5" panel={form}>
        {fields.map(({ key, label }) => (
          <Field key={key}>
            <FieldLabel>{label}</FieldLabel>
            <Input
              onChange={({ target }) => setServer({ ...server, [key]: target.value })}
              value={server[key]}
            />
          </Field>
        ))}
      </ResizablePanel>
      <ResizableHandle aria-label="Width of the form" panel={form} />
      <ResizablePanel className="p-5" minSize={240}>
        <h3 className="font-semibold text-sm">server.yaml</h3>
        <pre className="wrap-anywhere mt-3 whitespace-pre-wrap font-mono text-[0.8125rem] leading-6">
          {fileOf(server)}
        </pre>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
