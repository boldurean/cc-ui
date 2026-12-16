import { DownloadIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Separator } from '@/registry/default/ui/separator';

const parts = [
  { id: 'PW-112', name: 'Power cable set', price: 12.5, count: 40 },
  { id: 'DK-040', name: 'Docking station', price: 95, count: 4 },
  { id: 'CN-018', name: 'Cage nuts, 100', price: 9, count: 2 },
];

const total = parts.reduce((sum, { price, count }) => sum + price * count, 0);

const euros = (amount: number) => `€${amount.toLocaleString('en', { minimumFractionDigits: 2 })}`;

const Parts = () => (
  <ul className="flex flex-col gap-6 text-sm">
    {parts.map(({ id, name, price, count }) => (
      <li className="flex items-center @max-xs:gap-2 gap-4 tabular-nums" key={id}>
        <div className="min-w-0 flex-1">
          <p className="font-medium leading-5">{name}</p>
          <p className="text-muted-foreground text-xs leading-4">
            {id}, {euros(price)} each
          </p>
        </div>
        <p className="@max-xs:w-5 w-8 shrink-0 text-right text-muted-foreground">
          {count}
          <span className="sr-only"> ordered</span>
        </p>
        <p className="@max-xs:w-14 w-21 shrink-0 text-right">{euros(price * count)}</p>
      </li>
    ))}
  </ul>
);

export function Separator9() {
  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>PO-48213</CardTitle>
        <CardDescription>Hartmann, sent Fri 11 Dec</CardDescription>
      </CardHeader>
      <CardPanel>
        <Parts />
        <Separator className="mt-5 mb-3" />
        <dl className="flex items-center justify-between gap-4">
          <dt className="font-medium text-sm">Total</dt>
          <dd className="font-bold text-xl tabular-nums leading-7">{euros(total)}</dd>
        </dl>
      </CardPanel>
      <CardFooter>
        <CardDescription>Due Fri 18 Dec</CardDescription>
        <Button icon={<DownloadIcon aria-hidden="true" />} variant="outline">
          Download
        </Button>
      </CardFooter>
    </Card>
  );
}
