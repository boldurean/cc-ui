import { CircleCheckIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';

export function Alert5() {
  return (
    <Alert variant="success">
      <CircleCheckIcon />
      <AlertTitle>1,278 parts are imported</AlertTitle>
      <AlertDescription>You find them in the stock list for Dublin.</AlertDescription>
    </Alert>
  );
}
