import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';

const stops = ['Dublin', 'Naas', 'Kildare', 'Portlaoise', 'Cashel', 'Fermoy', 'Mallow', 'Cork'];
const done = 5;

export function Card9() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader className="flex items-center gap-3">
        <div className="relative">
          <Avatar className="[--avatar-size:--spacing(11)]">
            <AvatarFallback className="bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
              OH
            </AvatarFallback>
          </Avatar>
          <span className="absolute end-0 bottom-0 size-3 rounded-full border-2 border-background bg-success">
            <span className="sr-only">At work now</span>
          </span>
        </div>
        <div>
          <CardTitle>Omar Haddad</CardTitle>
          <CardDescription>Field engineer, Dublin</CardDescription>
        </div>
      </CardHeader>
      <CardPanel className="flex flex-col gap-2.5">
        <p className="flex justify-between text-sm">
          <span className="text-muted-foreground">Visits today</span>
          <span className="font-medium tabular-nums">
            {done} of {stops.length}
          </span>
        </p>
        <div aria-hidden="true" className="flex gap-1">
          {stops.map((stop, at) => (
            <span
              className={`h-1.5 flex-1 rounded-full ${at < done ? 'bg-success' : 'bg-foreground/10'}`}
              key={stop}
            />
          ))}
        </div>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button variant="outline">Message</Button>
        <Button variant="outline">See route</Button>
      </CardFooter>
    </Card>
  );
}
