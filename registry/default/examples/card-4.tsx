import { Badge } from '@/registry/default/ui/badge';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';

const batches = [
  { name: 'Sealant, white', where: '24 tubes · Shelf B4', left: '2 days', tone: 'error' },
  { name: 'Wood glue, 1 l', where: '8 bottles · Shelf B2', left: '6 days', tone: 'warning' },
  { name: 'Contact cleaner', where: '40 cans · Shelf C1', left: '13 days', tone: 'secondary' },
] as const;

export function Card4() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Use these first</CardTitle>
        <CardDescription>They expire within two weeks.</CardDescription>
      </CardHeader>
      <CardPanel className="pb-2">
        <ul>
          {batches.map(({ name, where, left, tone }) => (
            <li className="flex items-center justify-between gap-4 border-t py-2.5" key={name}>
              <div>
                <p className="font-medium text-sm">{name}</p>
                <p className="text-muted-foreground text-xs">{where}</p>
              </div>
              <Badge variant={tone}>{left}</Badge>
            </li>
          ))}
        </ul>
      </CardPanel>
    </Card>
  );
}
