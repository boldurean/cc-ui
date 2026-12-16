import { Button } from '@/registry/default/ui/button';
import {
  Sheet,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';

const facts = [
  { name: 'Supplier', value: 'Hartmann' },
  { name: 'Goes to', value: 'Dublin' },
  { name: 'Arrives', value: 'Friday, 18 December' },
  { name: 'Ordered by', value: 'Michael Lever' },
];

const lines = [
  { name: 'Patch cable, 3 m', count: 100, price: '€400' },
  { name: 'Fiber cable, 3 m', count: 40, price: '€240' },
  { name: 'Power cable set', count: 12, price: '€150' },
];

export function Sheet2() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Open order</SheetTrigger>
      <SheetPopup variant="inset">
        <SheetHeader>
          <SheetTitle>Order PO-48221</SheetTitle>
          <SheetDescription>Placed on 8 December, 152 parts</SheetDescription>
        </SheetHeader>
        <SheetPanel className="flex flex-col gap-5 text-sm">
          <dl className="flex flex-col gap-3">
            {facts.map(({ name, value }) => (
              <div className="flex justify-between gap-4" key={name}>
                <dt className="text-muted-foreground">{name}</dt>
                <dd className="text-end font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <ul className="divide-y border-y">
            {lines.map(({ name, count, price }) => (
              <li className="flex items-center gap-4 py-3" key={name}>
                <span className="flex-1 font-medium">{name}</span>
                <span className="text-muted-foreground tabular-nums">× {count}</span>
                <span className="w-12 text-end tabular-nums">{price}</span>
              </li>
            ))}
          </ul>
          <p className="flex justify-between gap-4 font-semibold">
            Total with delivery <span className="tabular-nums">€808</span>
          </p>
        </SheetPanel>
        <SheetFooter>
          <SheetClose render={<Button variant="ghost" />}>Close</SheetClose>
          <Button>Track delivery</Button>
        </SheetFooter>
      </SheetPopup>
    </Sheet>
  );
}
