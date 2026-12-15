import { LockIcon } from 'lucide-react';
import { useId } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Switch } from '@/registry/default/ui/switch';

export function Switch9() {
  const id = useId();

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle id={`${id}-name`}>Scan every device twice</CardTitle>
        <CardAction>
          <Switch
            aria-describedby={`${id}-reason ${id}-until`}
            aria-labelledby={`${id}-name`}
            defaultChecked
            disabled
          />
        </CardAction>
      </CardHeader>
      <CardPanel>
        <div className="flex gap-3 border-t pt-4">
          <Avatar className="[--avatar-size:--spacing(7)]">
            <AvatarFallback className="bg-cobalt-500/12 text-[.625rem] text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
              VB
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-sm leading-5">Vasilii Boldurean</p>
            <p className="text-muted-foreground text-xs leading-4">Site lead, Dublin</p>
            <p className="mt-1.5 text-muted-foreground text-sm" id={`${id}-reason`}>
              “The audit is on Friday. Until then we scan everything twice.”
            </p>
          </div>
        </div>
      </CardPanel>
      <CardFooter className="py-2.5">
        <CardDescription className="flex items-center gap-2" id={`${id}-until`}>
          <LockIcon aria-hidden="true" className="size-4 shrink-0" />
          You can change it from 19 December
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
