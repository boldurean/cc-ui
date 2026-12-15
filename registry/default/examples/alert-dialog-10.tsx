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
import { Button } from '@/registry/default/ui/button';

const paid = 960;

const costs = [
  { name: 'Drive back', amount: 38 },
  { name: 'Back on the shelf, 10%', amount: paid * 0.1 },
];

const back = costs.reduce((rest, { amount }) => rest - amount, paid);
const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

export function AlertDialog10() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive-outline" />}>
        Cancel order…
      </AlertDialogTrigger>
      <AlertDialogPopup className="sm:max-w-96">
        <AlertDialogHeader className="pb-4">
          <AlertDialogTitle>Cancel order PO-48213?</AlertDialogTitle>
          <AlertDialogDescription>
            The truck left Hartmann at 9:12. It can still turn around, but that is not free.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <dl className="flex flex-col gap-3 px-6 pb-6 text-sm tabular-nums *:flex *:justify-between *:gap-4">
          <div>
            <dt className="text-muted-foreground">You paid</dt>
            <dd>{euros(paid)}</dd>
          </div>
          {costs.map(({ name, amount }) => (
            <div key={name}>
              <dt className="text-muted-foreground">{name}</dt>
              <dd>−{euros(amount)}</dd>
            </div>
          ))}
          <div className="items-baseline border-t pt-3 font-medium">
            <dt>You get back</dt>
            <dd className="font-bold text-xl">{euros(back)}</dd>
          </div>
        </dl>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="outline" />}>Let it come</AlertDialogClose>
          <AlertDialogClose render={<Button variant="destructive" />}>
            Cancel order
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}
