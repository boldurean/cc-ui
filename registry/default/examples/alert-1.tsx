import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';

export function Alert1() {
  return (
    <Alert>
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        <p>Describe what can be done about it here.</p>
      </AlertDescription>
    </Alert>
  );
}
