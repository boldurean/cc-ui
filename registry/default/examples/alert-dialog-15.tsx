'use client';

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/registry/default/ui/alert-dialog';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';

// The bar ends a little above the total, so people see how far it runs past the limit.
const order = { total: 38000, limit: 30000, barEnd: 40000 };
const limitShare = `${(order.limit / order.barEnd) * 100}%`;

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;
const over = `${euros(order.total - order.limit)} over`;

const PriceMeter = () => (
  <div className="flex flex-col gap-2.5">
    <div className="relative">
      <Meter
        aria-label="Price of the order"
        getAriaValueText={() => `${euros(order.total)}, ${over} the limit`}
        max={order.barEnd}
        value={order.total}
      >
        <MeterTrack className="relative rounded-full">
          <MeterIndicator className="bg-warning" />
          <span
            className="absolute inset-y-0 start-0 bg-muted-foreground"
            style={{ width: limitShare }}
          />
        </MeterTrack>
      </Meter>
      <span
        aria-hidden="true"
        className="absolute -top-1 -ms-px h-4 w-0.5 rounded-full bg-foreground"
        style={{ insetInlineStart: limitShare }}
      />
    </div>
    <p
      className="min-w-fit whitespace-nowrap text-end text-muted-foreground text-xs leading-4 tabular-nums"
      style={{ width: limitShare }}
    >
      Limit for one order, {euros(order.limit)}
    </p>
  </div>
);

export function AlertDialog15() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        Approve PO-48224…
      </AlertDialogTrigger>
      <AlertDialogPopup className="sm:max-w-96">
        <AlertDialogHeader className="pb-4">
          <AlertDialogTitle>Approve PO-48224?</AlertDialogTitle>
          <AlertDialogDescription>
            Fergal Coffey asks for one GPU server, 4U, for Hall 2.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex flex-col gap-3 px-6 pb-6">
          <div className="flex items-center justify-between gap-4">
            <p className="font-bold text-3xl leading-9 tabular-nums">{euros(order.total)}</p>
            <Badge size="lg" variant="warning">
              {over}
            </Badge>
          </div>
          <PriceMeter />
        </div>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="ghost" />}>Keep request open</AlertDialogClose>
          <AlertDialogClose render={<Button />}>Approve anyway</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}
