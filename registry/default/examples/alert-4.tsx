import { InfoIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';

export function Alert4() {
  return (
    <Alert variant="info">
      <InfoIcon />
      <AlertTitle>The switch in rack B2 restarts at 18:00</AlertTitle>
      <AlertDescription>Hall 1 has no network for about two minutes.</AlertDescription>
    </Alert>
  );
}
