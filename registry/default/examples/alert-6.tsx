import { TriangleAlertIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';

export function Alert6() {
  return (
    <Alert variant="warning">
      <TriangleAlertIcon />
      <AlertTitle>Only 3 rack servers left</AlertTitle>
      <AlertDescription>Order more this week. Hartmann delivers in 4 days.</AlertDescription>
    </Alert>
  );
}
