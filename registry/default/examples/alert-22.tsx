import { InfoIcon } from 'lucide-react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';

export function Alert22() {
  return (
    <Card className="w-80 max-w-full">
      <CardHeader>
        <CardTitle>Laptops</CardTitle>
      </CardHeader>
      <CardPanel>
        <Alert>
          <InfoIcon aria-hidden="true" />
          <AlertTitle>3 new laptops have no owner</AlertTitle>
          <AlertDescription>
            Pick a person for each one, so support knows who to call.
          </AlertDescription>
          <AlertAction>
            <Button size="xs" variant="ghost">
              Dismiss
            </Button>
            <Button size="xs">Pick owners</Button>
          </AlertAction>
        </Alert>
      </CardPanel>
    </Card>
  );
}
