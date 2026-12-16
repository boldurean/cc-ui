'use client';

import { CopyIcon, DownloadIcon, EllipsisIcon, PrinterIcon, Trash2Icon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Group, GroupSeparator, GroupText } from '@/registry/default/ui/group';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/default/ui/menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const firstOrders = [
  { id: 'PO-48213', what: '12 docks', day: 'Thu, 17 Dec', total: 1140 },
  { id: 'PO-48216', what: '4 switches', day: 'Wed, 16 Dec', total: 11600 },
  { id: 'PO-48217', what: '120 patch cables', day: 'Thu, 17 Dec', total: 480 },
  { id: 'PO-48218', what: '2 racks', day: 'Fri, 18 Dec', total: 2500 },
  { id: 'PO-48220', what: '18 SSDs', day: 'Tue, 22 Dec', total: 900 },
];

type Order = (typeof firstOrders)[number];
type Note = { text: string; before?: Order[] };

const firstNote: Note = { text: 'Dublin' };

const countOf = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

type ActionsProps = {
  count: number;
  onNote: (text: string) => void;
  onCopy: () => void;
  onDelete: () => void;
};

const OrderActions = ({ count, onNote, onCopy, onDelete }: ActionsProps) => {
  const printButton = useRef<HTMLButtonElement>(null);
  const [folded, setFolded] = useState(false);
  const none = count === 0;
  const print = () => onNote(`Printing ${countOf(count, 'label')}`);

  return (
    <Group aria-label="Actions for the selected orders">
      <GroupText
        aria-live="polite"
        className="rounded-md px-[calc(--spacing(2.5)-1px)] tabular-nums before:rounded-[calc(var(--radius-md)-1px)]"
      >
        <span>
          {count}
          <span className="@max-2xs:sr-only"> selected</span>
        </span>
      </GroupText>
      <GroupSeparator />
      <Button disabled={none} size="sm" variant="outline">
        Move…
      </Button>
      <GroupSeparator />
      <Button
        className="@max-sm:hidden"
        disabled={none}
        onClick={print}
        ref={printButton}
        size="sm"
        variant="outline"
      >
        Print labels
      </Button>
      <GroupSeparator className="@max-sm:hidden" />
      {/* A narrow frame hides the print button, so the menu takes it in. */}
      <Menu onOpenChange={() => setFolded(printButton.current?.offsetParent === null)}>
        <MenuTrigger render={<Button aria-label="More actions" size="icon-sm" variant="outline" />}>
          <EllipsisIcon aria-hidden="true" />
        </MenuTrigger>
        <MenuPopup align="start">
          {folded && (
            <MenuItem disabled={none} onClick={print}>
              <PrinterIcon aria-hidden="true" />
              Print labels
            </MenuItem>
          )}
          <MenuItem disabled={none} onClick={() => onNote(`${countOf(count, 'order')} exported`)}>
            <DownloadIcon aria-hidden="true" />
            Export
          </MenuItem>
          <MenuItem disabled={none} onClick={onCopy}>
            <CopyIcon aria-hidden="true" />
            Copy the numbers
          </MenuItem>
          <MenuSeparator />
          <MenuItem disabled={none} onClick={onDelete} variant="destructive">
            <Trash2Icon aria-hidden="true" />
            Delete
          </MenuItem>
        </MenuPopup>
      </Menu>
    </Group>
  );
};

type RowProps = { order: Order; picked: boolean; onPick: (picked: boolean) => void };

const OrderRow = ({ order: { id, what, day, total }, picked, onPick }: RowProps) => (
  <TableRow className="h-12 @max-md:h-14" data-state={picked ? 'selected' : undefined}>
    <TableCell>
      <Checkbox aria-label={`Select ${id}`} checked={picked} onCheckedChange={onPick} />
    </TableCell>
    <TableCell className="@max-md:w-full">
      <p className="font-medium leading-5">{id}</p>
      <p className="text-muted-foreground text-xs leading-4 @md:hidden">{what}</p>
    </TableCell>
    <TableCell className="w-full leading-5 @max-md:hidden">{what}</TableCell>
    <TableCell className="text-right text-muted-foreground leading-5 @max-md:hidden">
      {day}
    </TableCell>
    <TableCell className="text-right">
      <p className="leading-5">€{total.toLocaleString('en')}</p>
      <p className="text-muted-foreground text-xs leading-4 @md:hidden">{day}</p>
    </TableCell>
  </TableRow>
);

const OrdersHead = () => (
  <TableHeader className="sr-only">
    <TableRow>
      <TableHead>Select</TableHead>
      <TableHead>Order</TableHead>
      <TableHead className="@max-md:hidden">What</TableHead>
      <TableHead className="@max-md:hidden">Delivery</TableHead>
      <TableHead>Total</TableHead>
    </TableRow>
  </TableHeader>
);

const OrdersTitle = ({ note, onUndo }: { note: Note; onUndo: () => void }) => (
  <FrameHeader className="h-12 flex-row items-center gap-1 py-0 ps-4 pe-2">
    <FrameTitle>
      Orders<span className="@max-sm:sr-only"> on their way</span>
    </FrameTitle>
    <p
      aria-live="polite"
      className="ms-auto whitespace-nowrap pe-2 text-muted-foreground text-sm tabular-nums"
    >
      {note.text}
    </p>
    {note.before && (
      <Button onClick={onUndo} size="sm" variant="ghost">
        Undo
      </Button>
    )}
  </FrameHeader>
);

export function Group23() {
  const [orders, setOrders] = useState(firstOrders);
  const [picked, setPicked] = useState(['PO-48213', 'PO-48217', 'PO-48218']);
  const [note, setNote] = useState(firstNote);
  const selectAll = useRef<HTMLButtonElement>(null);
  const count = picked.length;

  const copy = () => {
    navigator.clipboard.writeText(picked.join(', '));
    setNote({ text: `${countOf(count, 'number')} copied` });
  };

  const remove = () => {
    setNote({ text: `${count} deleted`, before: orders });
    setOrders(orders.filter(({ id }) => !picked.includes(id)));
    setPicked([]);
  };

  // Undo goes away with the press, so the focus moves to the box above the rows.
  const undo = () => {
    setOrders(note.before ?? orders);
    setNote(firstNote);
    selectAll.current?.focus();
  };

  return (
    <Frame className="@container w-full max-w-2xl">
      <OrdersTitle note={note} onUndo={undo} />
      <FramePanel className="min-h-72.5 overflow-hidden p-0 @max-md:min-h-82.5">
        <div className="flex h-12 items-center gap-2.5 border-b px-4">
          <Checkbox
            aria-label="Select all orders"
            checked={count > 0 && count === orders.length}
            indeterminate={count > 0 && count < orders.length}
            onCheckedChange={(all) => setPicked(all ? orders.map(({ id }) => id) : [])}
            ref={selectAll}
          />
          <OrderActions
            count={count}
            onCopy={copy}
            onDelete={remove}
            onNote={(text) => setNote({ text })}
          />
        </div>
        <Table aria-label="Orders on their way">
          <OrdersHead />
          <TableBody>
            {orders.map((order) => (
              <OrderRow
                key={order.id}
                onPick={(add) =>
                  setPicked(add ? [...picked, order.id] : picked.filter((id) => id !== order.id))
                }
                order={order}
                picked={picked.includes(order.id)}
              />
            ))}
          </TableBody>
        </Table>
        {orders.length === 0 && (
          <p className="px-4 py-10 text-center text-muted-foreground text-sm">No orders left</p>
        )}
      </FramePanel>
    </Frame>
  );
}
