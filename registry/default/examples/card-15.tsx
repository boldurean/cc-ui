import { Button } from '@/registry/default/ui/button';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';

const row = 'flex h-11 items-center gap-2.5 border-t text-sm';

export function Card15() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Equipment</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Checked just now</CardAction>
      </CardHeader>
      <CardPanel className="pb-1.5">
        <ul>
          <li className={row}>
            <span aria-hidden="true" className="size-2 rounded-full bg-success" />
            <span className="flex-1">Scanners</span>
            <span className="text-muted-foreground">12 on</span>
          </li>
          <li className={row}>
            <span aria-hidden="true" className="size-2 rounded-full bg-warning" />
            <span className="flex-1">
              Label printer<span className="sr-only">, out of paper</span>
            </span>
            <Button size="xs" variant="outline">
              Add paper
            </Button>
          </li>
          <li className={row}>
            <span aria-hidden="true" className="size-2 rounded-full bg-success" />
            <span className="flex-1">Gate camera</span>
            <span className="text-muted-foreground">On</span>
          </li>
        </ul>
      </CardPanel>
    </Card>
  );
}
