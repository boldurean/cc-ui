import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';

export function Alert1() {
  return (
    <Alert>
      <AlertTitle>Stock now shows all sites</AlertTitle>
      <AlertDescription>
        <p>Pick a site at the top to see one at a time.</p>
      </AlertDescription>
    </Alert>
  );
}
