import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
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

const numbers = [
  { name: 'racks', value: 42 },
  { name: 'halls', value: 2 },
  { name: 'people in', value: 11 },
];

export function Card8() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Dublin</CardTitle>
        <CardDescription>8 Dock Road</CardDescription>
        <CardAction className="h-5 gap-1.5 font-medium text-sm text-success-foreground">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
          Open until 16:00
        </CardAction>
      </CardHeader>
      <CardPanel>
        <dl className="grid grid-cols-3 divide-x rounded-lg bg-muted py-3">
          {numbers.map(({ name, value }) => (
            <div className="flex flex-col-reverse px-3.5" key={name}>
              <dt className="text-muted-foreground text-xs">{name}</dt>
              <dd className="font-semibold text-lg tabular-nums leading-6">{value}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
      <CardFooter>
        <div className="flex flex-1 items-center gap-2 ps-2 text-sm">
          <Avatar className="text-[.625rem] [--avatar-size:--spacing(6)]">
            <AvatarFallback className="bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
              VB
            </AvatarFallback>
          </Avatar>
          Vasilii Boldurean
        </div>
        <Button variant="outline">Call</Button>
      </CardFooter>
    </Card>
  );
}
