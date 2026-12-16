import { CircleAlertIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';

export function Alert7() {
  return (
    <Alert variant="error">
      <CircleAlertIcon />
      <AlertTitle>The order did not go out</AlertTitle>
      <AlertDescription>Hartmann does not answer. Try again in a few minutes.</AlertDescription>
    </Alert>
  );
}
