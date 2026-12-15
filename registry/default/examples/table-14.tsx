'use client';

import { useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Switch } from '@/registry/default/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const rights = ['See stock', 'Count', 'Order', 'Approve'];

const roles = [
  { name: 'Site lead', people: '1 person' },
  { name: 'Service desk', people: '6 people' },
  { name: 'Field engineer', people: '4 people' },
];

const firstGiven = [
  'Site lead: See stock',
  'Site lead: Count',
  'Site lead: Order',
  'Site lead: Approve',
  'Service desk: See stock',
  'Service desk: Count',
  'Service desk: Order',
  'Field engineer: See stock',
];

export function Table14() {
  const [given, setGiven] = useState(firstGiven);

  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Rights in Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">Saved at once</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Rights in Dublin">
          <TableHeader>
            <TableRow>
              <TableHead>Role</TableHead>
              {rights.map((right) => (
                <TableHead className="text-center" key={right}>
                  {right}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {roles.map(({ name, people }) => (
              <TableRow key={name}>
                <TableCell>
                  <p className="font-medium leading-5">{name}</p>
                  <p className="text-muted-foreground text-xs leading-4">{people}</p>
                </TableCell>
                {rights.map((right) => {
                  const id = `${name}: ${right}`;
                  return (
                    <TableCell className="text-center" key={right}>
                      <Switch
                        aria-label={id}
                        checked={given.includes(id)}
                        className="align-middle"
                        onCheckedChange={(on) =>
                          setGiven(on ? [...given, id] : given.filter((one) => one !== id))
                        }
                      />
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
