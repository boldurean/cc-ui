import { TruckIcon } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameFooter, FramePanel } from '@/registry/default/ui/frame';
import { Progress, ProgressIndicator, ProgressTrack } from '@/registry/default/ui/progress';

const total = 255;
const left = 120;

// Two of three stretches are done, and the road is the last one.
const place = Math.round(((2 + (total - left) / total) / 3) * 100);

const stops = [
  { name: 'Ordered', time: '11 Dec', className: '' },
  { name: 'Packed', time: '14 Dec', className: 'col-span-2 text-center' },
  { name: 'Left Dublin', time: 'Today, 8:20', className: 'col-span-2 text-center' },
];

const Route = () => (
  <Progress
    aria-label="Way to Cork"
    aria-valuetext={`${left} km to go of ${total} km`}
    className="relative h-7 justify-center"
    value={place}
  >
    <ProgressTrack>
      <ProgressIndicator className="rounded-full" />
    </ProgressTrack>
    <span className="absolute start-1/3 top-2.25 -ms-1.25 size-2.5 rounded-full bg-primary ring-2 ring-background" />
    <span className="absolute start-2/3 top-2.25 -ms-1.25 size-2.5 rounded-full bg-primary ring-2 ring-background" />
    <span
      className="absolute top-0 -ms-3.5 flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground"
      style={{ insetInlineStart: `${place}%` }}
    >
      <TruckIcon aria-hidden="true" className="size-4" />
    </span>
  </Progress>
);

export function Progress7() {
  return (
    <Frame className="w-full max-w-md">
      <FramePanel className="p-0">
        <div className="px-4 pt-4">
          <p className="text-muted-foreground text-sm">PO-48213 to Cork</p>
          <p className="flex items-baseline gap-2 pt-1.5 text-muted-foreground text-sm">
            <span className="font-bold text-3xl text-foreground tabular-nums tracking-tight">
              {left} km
            </span>
            to go of {total} km
          </p>
        </div>
        <div className="flex flex-col gap-2.5 px-4 py-9">
          <Route />
          <ol className="grid grid-cols-6 whitespace-nowrap text-muted-foreground text-xs leading-4">
            {stops.map(({ name, time, className }) => (
              <li className={className} key={name}>
                <p className="font-medium text-foreground">{name}</p>
                <p>{time}</p>
              </li>
            ))}
            <li className="flex flex-col items-end">
              <p>Cork</p>
              <p>
                <span className="sr-only">Expected at </span>13:00
              </p>
            </li>
          </ol>
        </div>
        <div className="flex items-center gap-3 border-t px-4 py-2.5">
          <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
            <AvatarFallback className="bg-jade-500/12 text-[.625rem] text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
              OH
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="font-medium text-sm leading-5">Omar Haddad</p>
            <p className="text-muted-foreground text-xs leading-4">
              Field engineer, 14 servers on board
            </p>
          </div>
        </div>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p className="text-muted-foreground text-sm">On time so far</p>
        <Button variant="outline">Call Omar</Button>
      </FrameFooter>
    </Frame>
  );
}
