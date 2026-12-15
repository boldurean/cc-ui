'use client';

import { useState } from 'react';
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from '@/registry/default/ui/avatar';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Label } from '@/registry/default/ui/label';

const jobs = ['Mount the servers', 'Label the cables', 'Test the power'];

export function Card14() {
  const [done, setDone] = useState(jobs.slice(0, 2));

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle id="build-rack">Build rack C4</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Due 15:00</CardAction>
      </CardHeader>
      <CardPanel>
        <CheckboxGroup
          aria-labelledby="build-rack"
          className="gap-2.5"
          onValueChange={setDone}
          value={done}
        >
          {jobs.map((job) => (
            <Label
              className="font-normal text-foreground has-data-checked:text-muted-foreground has-data-checked:line-through"
              key={job}
            >
              <Checkbox value={job} />
              {job}
            </Label>
          ))}
        </CheckboxGroup>
      </CardPanel>
      <CardFooter className="ps-3">
        <span className="sr-only">Vasilii Boldurean, Omar Haddad and 2 more</span>
        <AvatarGroup
          aria-hidden="true"
          className="*:text-[.625rem] [--avatar-overlap:--spacing(1)] [--avatar-size:--spacing(6)]"
        >
          <Avatar>
            <AvatarFallback className="bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300">
              VB
            </AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback className="bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
              OH
            </AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+2</AvatarGroupCount>
        </AvatarGroup>
        <CardDescription aria-live="polite" className="text-end">
          {done.length} of {jobs.length} done
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
