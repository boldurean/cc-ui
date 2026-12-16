import { InfoIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';

export function Alert2() {
  return (
    <Alert>
      <InfoIcon />
      <AlertTitle>Old counts are in the archive</AlertTitle>
      <AlertDescription>Open it to see the counts from before 2025.</AlertDescription>
    </Alert>
  );
}
