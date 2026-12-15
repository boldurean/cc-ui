import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';

const lines = [
  { name: 'Patch cable, 3 m', count: 120, cents: 48_000 },
  { name: 'Fiber cable, 3 m', count: 37, cents: 22_200 },
  { name: 'Rail kit, 1U', count: 44, cents: 55_000 },
];
const taxRate = 0.19;

const money = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' });
const net = lines.reduce((sum, { cents }) => sum + cents, 0);

// The dialog is a frame already. A list inside it is parted by lines, not by a frame of its own.
const Lines = () => (
  <table className="w-full text-sm">
    <caption className="pb-2 text-start font-semibold">{lines.length} lines</caption>
    <tbody>
      {lines.map(({ name, count, cents }) => (
        <tr className="h-10 border-t" key={name}>
          <th className="text-start font-normal" scope="row">
            {name}
          </th>
          <td className="w-16 text-muted-foreground tabular-nums">× {count}</td>
          <td className="w-24 text-end tabular-nums">{money.format(cents / 100)}</td>
        </tr>
      ))}
    </tbody>
    <tfoot>
      <tr className="h-12 border-t align-bottom">
        <th className="text-start font-normal text-muted-foreground" colSpan={2} scope="row">
          Total with tax
        </th>
        <td className="text-end font-semibold tabular-nums">
          {money.format((net * (1 + taxRate)) / 100)}
        </td>
      </tr>
    </tfoot>
  </table>
);

export const Dialog19 = () => (
  <Dialog>
    <DialogTrigger render={<Button variant="outline" />}>Approve order…</DialogTrigger>
    <DialogPopup className="sm:max-w-115" showCloseButton={false}>
      <DialogHeader>
        <DialogTitle>Approve order PO-48213</DialogTitle>
        <DialogDescription>Hartmann can start on it as soon as you approve.</DialogDescription>
      </DialogHeader>
      <DialogPanel>
        <Lines />
      </DialogPanel>
      <DialogFooter>
        <DialogClose
          render={<Button className="text-destructive-foreground sm:me-auto" variant="ghost" />}
        >
          Reject
        </DialogClose>
        <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
        <DialogClose render={<Button />}>Approve</DialogClose>
      </DialogFooter>
    </DialogPopup>
  </Dialog>
);
