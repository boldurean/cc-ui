import { InfoIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';

const hours = [
  { days: 'Monday to Thursday', open: '7:00 – 16:00' },
  { days: 'Friday', open: '7:00 – 14:00' },
  { days: 'Saturday', open: '8:00 – 12:00' },
  { days: 'Sunday', open: 'Closed' },
];

export function Alert8() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3.5">
      <p className="font-semibold">Opening hours, Dublin</p>
      <Alert role="note">
        <InfoIcon aria-hidden="true" />
        <AlertTitle>Closed from 24 to 27 December</AlertTitle>
        <AlertDescription>The last pickup is on 23 December at 14:00.</AlertDescription>
      </Alert>
      <dl className="text-sm">
        {hours.map(({ days, open }) => (
          <div className="flex justify-between gap-4 border-t py-2.25" key={days}>
            <dt>{days}</dt>
            <dd className="text-muted-foreground tabular-nums">{open}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
