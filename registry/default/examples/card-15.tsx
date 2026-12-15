import { Button } from '@/registry/default/ui/button';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';

const row = 'flex h-11 items-center gap-2.5 border-t text-sm';

export function Card15() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Server room</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Checked just now</CardAction>
      </CardHeader>
      <CardPanel className="pb-1.5">
        <ul>
          <li className={row}>
            <span aria-hidden="true" className="size-2 rounded-full bg-success" />
            <span className="flex-1">Cooling</span>
            <span className="text-muted-foreground">21 °C</span>
          </li>
          <li className={row}>
            <span aria-hidden="true" className="size-2 rounded-full bg-warning" />
            <span className="flex-1">
              Backup power<span className="sr-only">, not tested this month</span>
            </span>
            <Button size="xs" variant="outline">
              Test now
            </Button>
          </li>
          <li className={row}>
            <span aria-hidden="true" className="size-2 rounded-full bg-success" />
            <span className="flex-1">Door camera</span>
            <span className="text-muted-foreground">On</span>
          </li>
        </ul>
      </CardPanel>
    </Card>
  );
}
