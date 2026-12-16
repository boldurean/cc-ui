import { InfoIcon } from 'lucide-react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';

export function Alert3() {
  return (
    <Alert>
      <InfoIcon />
      <AlertTitle>3 new laptops have no owner</AlertTitle>
      <AlertDescription>Pick a person for each one, so support knows who to call.</AlertDescription>
      <AlertAction>
        <Button size="xs" variant="ghost">
          Dismiss
        </Button>
        <Button size="xs">Pick owners</Button>
      </AlertAction>
    </Alert>
  );
}
