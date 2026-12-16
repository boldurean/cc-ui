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

export function Card7() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader className="flex items-center gap-3">
        <Avatar className="[--avatar-size:--spacing(9)]">
          <AvatarFallback className="bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300">
            ML
          </AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="text-sm">12 docks for floor 2</CardTitle>
          <CardDescription className="text-xs">Michael Lever · 20 minutes ago</CardDescription>
        </div>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3.5">
        <blockquote className="text-muted-foreground text-sm">
          “Two failed last night. The new starters can’t work without them.”
        </blockquote>
        <p className="flex items-baseline gap-1.5 text-muted-foreground text-sm">
          <span className="font-bold text-foreground text-xl tabular-nums leading-6">€1,140</span>
          of €5,000 left this month
        </p>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button variant="outline">Say no</Button>
        <Button>Approve</Button>
      </CardFooter>
    </Card>
  );
}
