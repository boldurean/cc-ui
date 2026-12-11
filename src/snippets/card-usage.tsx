import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';

export const BillingCard = () => (
  <Card>
    <CardHeader>
      <CardTitle>Billing</CardTitle>
      <CardDescription>Invoices go to the address on file.</CardDescription>
    </CardHeader>
    <CardPanel>The next invoice is due on 1 January 2027.</CardPanel>
    <CardFooter>
      <Button variant="outline">Change address</Button>
    </CardFooter>
  </Card>
);
