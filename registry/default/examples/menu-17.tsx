'use client';

import { Columns3Icon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuPopup,
  MenuTrigger,
} from '@/registry/default/ui/menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const columns = [
  { id: 'name', title: 'Part', look: 'font-medium' },
  { id: 'number', title: 'Number', look: 'text-muted-foreground' },
  { id: 'stock', title: 'In stock', look: 'text-right' },
  { id: 'shelf', title: 'Shelf', look: 'text-muted-foreground' },
  { id: 'supplier', title: 'Supplier', look: 'text-muted-foreground' },
  { id: 'price', title: 'Price', look: 'text-right' },
] as const;

type ColumnId = (typeof columns)[number]['id'];

const toPart = ([name, number, stock, shelf, supplier, price]: readonly string[]) => ({
  name,
  number,
  stock,
  shelf,
  supplier,
  price,
});

const parts = [
  ['Patch cable, 3 m', 'PC-204', '340', 'B4', 'Hartmann', '€4.00'],
  ['Fiber cable, 3 m', 'FC-210', '96', 'B4', 'Hartmann', '€6.00'],
  ['Rail kit, 2U', 'RK-220', '12', 'B4', 'Northlink', '€5.00'],
  ['Rail kit, 1U', 'RK-300', '0', 'B4', 'Northlink', '€12.50'],
  ['Cage nuts, 100', 'CN-018', '2,400', 'B4', 'Northlink', '€9.00'],
  ['SSD, 960 GB', 'SD-018', '18', 'C1', 'Northlink', '€50.00'],
  ['Power cable set', 'PW-112', '40', 'A3', 'Hartmann', '€12.50'],
  ['Docking station', 'DK-040', '24', 'A2', 'Northlink', '€95.00'],
].map(toPart);

type ColumnsMenuProps = {
  shown: ColumnId[];
  onToggle: (id: ColumnId, checked: boolean) => void;
};

const ColumnsMenu = ({ shown, onToggle }: ColumnsMenuProps) => (
  <Menu>
    <MenuTrigger render={<Button variant="outline" />}>
      <Columns3Icon aria-hidden="true" />
      Columns
    </MenuTrigger>
    <MenuPopup align="end" className="w-42">
      <MenuGroup>
        <MenuGroupLabel>Show in the table</MenuGroupLabel>
        {columns.map(({ id, title }) => (
          <MenuCheckboxItem
            checked={shown.includes(id)}
            disabled={id === 'name'}
            key={id}
            onCheckedChange={(checked) => onToggle(id, checked)}
          >
            {title}
          </MenuCheckboxItem>
        ))}
      </MenuGroup>
    </MenuPopup>
  </Menu>
);

const PartsTable = ({ shown }: { shown: ColumnId[] }) => {
  const visible = columns.filter(({ id }) => shown.includes(id));

  return (
    <Table aria-label="Parts">
      <TableHeader>
        <TableRow>
          {visible.map(({ id, title, look }) => (
            <TableHead
              className={`px-2 first:ps-4 last:pe-4 ${look === 'text-right' ? look : ''}`}
              key={id}
            >
              {title}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {parts.map((part) => (
          <TableRow key={part.number}>
            {visible.map(({ id, look }) => (
              <TableCell className={`px-2 first:ps-4 last:pe-4 ${look}`} key={id}>
                {part[id]}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export function Menu17() {
  const [shown, setShown] = useState<ColumnId[]>(['name', 'number', 'stock']);
  const toggle = (id: ColumnId, checked: boolean) =>
    setShown(checked ? [...shown, id] : shown.filter((other) => other !== id));

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border bg-background shadow-xs/5">
      <div className="flex h-14 items-center justify-between gap-4 border-b ps-4 pe-3">
        <p className="font-semibold text-base">Parts</p>
        <ColumnsMenu onToggle={toggle} shown={shown} />
      </div>
      <PartsTable shown={shown} />
    </div>
  );
}
