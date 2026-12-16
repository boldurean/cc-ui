import { useId } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

export function Label8() {
  const id = useId();

  return (
    <Card className="w-full max-w-70">
      <CardHeader>
        <CardTitle>Delivery to Dublin</CardTitle>
        <CardDescription>2 rack servers, 2U</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          {/* The usual line of a label is tight. Two lines need a little more air. */}
          <Label className="text-pretty text-base/5 sm:text-sm/5" htmlFor={`${id}-place`}>
            Where should we leave the rack servers when Dock 2 is full?
          </Label>
          <Input defaultValue="Hall 1, next to rack A1" id={`${id}-place`} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-code`}>Door code</Label>
          <Input
            autoComplete="off"
            id={`${id}-code`}
            inputMode="numeric"
            maxLength={4}
            placeholder="e.g. 4821"
          />
        </div>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button>Send to the van</Button>
      </CardFooter>
    </Card>
  );
}
