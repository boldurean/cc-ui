import { CircleAlertIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';

export function AlertVariants() {
  return (
    <div className="flex flex-col gap-3">
      <Alert>
        <InfoIcon aria-hidden="true" />
        <AlertTitle>Old counts are in the archive</AlertTitle>
        <AlertDescription>Open it to see the counts from before 2025.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <InfoIcon aria-hidden="true" />
        <AlertTitle>The switch in rack B2 restarts at 18:00</AlertTitle>
        <AlertDescription>Hall 1 has no network for about two minutes.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CircleCheckIcon aria-hidden="true" />
        <AlertTitle>1,278 parts are imported</AlertTitle>
        <AlertDescription>You find them in the stock list for Dublin.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlertIcon aria-hidden="true" />
        <AlertTitle>Only 3 rack servers left</AlertTitle>
        <AlertDescription>Order more this week. Hartmann delivers in 4 days.</AlertDescription>
      </Alert>
      <Alert variant="error">
        <CircleAlertIcon aria-hidden="true" />
        <AlertTitle>The order did not go out</AlertTitle>
        <AlertDescription>Hartmann does not answer. Try again in a few minutes.</AlertDescription>
      </Alert>
    </div>
  );
}
