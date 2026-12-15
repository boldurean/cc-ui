import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';

export function Card12() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle className="font-normal text-muted-foreground text-sm">
          Invoice INV-2041
        </CardTitle>
        <CardAction>
          <Badge variant="warning">Due Friday</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <p className="font-bold text-3xl tabular-nums">
          €1,250<span className="font-semibold text-muted-foreground text-xl">.00</span>
        </p>
      </CardPanel>
      <CardFooter>
        <CardDescription>From Hartmann</CardDescription>
        <Button variant="ghost">Open</Button>
        <Button>Pay</Button>
      </CardFooter>
    </Card>
  );
}
