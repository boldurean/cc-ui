import { Badge } from '@/registry/default/ui/badge';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';

const contracts = [
  { name: 'Firewall license', where: 'Leeds and Bristol', left: '2 days', tone: 'error' },
  { name: 'Backup license', where: '120 users', left: '6 days', tone: 'warning' },
  { name: 'Support contract', where: '14 servers · Hall 1', left: '13 days', tone: 'secondary' },
] as const;

export function Card4() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Renew these first</CardTitle>
        <CardDescription>They end within two weeks.</CardDescription>
      </CardHeader>
      <CardPanel className="pb-2">
        <ul>
          {contracts.map(({ name, where, left, tone }) => (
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
