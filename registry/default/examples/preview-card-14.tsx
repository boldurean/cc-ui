import { CheckIcon } from 'lucide-react';
import { Badge } from '@/registry/default/ui/badge';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const linkClassName =
  'rounded-sm text-primary underline decoration-primary/40 underline-offset-4 outline-none hover:decoration-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-primary';

const steps = [
  { id: 'clear', text: 'Clear the space in Hall 2', done: true },
  { id: 'parcel', order: 'PO-48230', text: 'arrives', done: false },
  { id: 'racks', text: 'Put up the two racks', done: false },
  { id: 'servers', text: 'Mount the servers', done: false },
  { id: 'power', text: 'Connect power and network', done: false },
];

const marks = {
  done: { word: 'done', dot: 'bg-success', line: 'bg-success', text: '' },
  now: { word: 'now', dot: 'bg-success', line: 'bg-input', text: 'font-medium' },
  next: { word: 'next', dot: 'border-2 border-foreground/20', line: 'bg-input', text: '' },
} as const;

const stops = [
  { name: 'Left Hartmann', day: 'Sat 12 Dec', state: 'done' },
  { name: 'In the Dublin hub', day: 'Mon 14 Dec', state: 'now' },
  { name: 'At our door', day: 'Wed 16 Dec', state: 'next' },
] as const;

const Stops = () => (
  <ol className="border-t pt-3">
    {stops.map(({ name, day, state }) => (
      <li className="group/stop flex h-8 gap-3 last:h-5" key={name}>
        <span aria-hidden="true" className="flex w-2.5 flex-col items-center gap-0.75 pt-1.25">
          <span className={`size-2.5 shrink-0 rounded-full ${marks[state].dot}`} />
          <span
            className={`w-0.5 flex-1 rounded-full group-last/stop:hidden ${marks[state].line}`}
          />
        </span>
        <span className={`flex-1 ${marks[state].text}`}>
          {name}
          <span className="sr-only">, {marks[state].word}</span>
        </span>
        <span className="text-muted-foreground tabular-nums">{day}</span>
      </li>
    ))}
  </ol>
);

const ParcelCard = () => (
  <div className="flex flex-col gap-3">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="font-semibold text-base leading-5">2 racks, 6 servers</p>
        <p className="text-muted-foreground">From Hartmann</p>
      </div>
      <Badge variant="success">On time</Badge>
    </div>
    <Stops />
  </div>
);

const ParcelLink = ({ order }: { order: string }) => (
  <PreviewCard>
    <PreviewCardTrigger className={linkClassName} href={`#${order.toLowerCase()}`}>
      {order}
    </PreviewCardTrigger>
    <PreviewCardPopup align="start" className="w-72" sideOffset={8}>
      <ParcelCard />
    </PreviewCardPopup>
  </PreviewCard>
);

const StepMark = ({ done, place }: { done: boolean; place: number }) =>
  done ? (
    <span className="flex size-6 shrink-0 items-center justify-center">
      <CheckIcon aria-hidden="true" className="size-4" />
      <span className="sr-only">Done</span>
    </span>
  ) : (
    <span
      aria-hidden="true"
      className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground text-xs tabular-nums"
    >
      {place}
    </span>
  );

export function PreviewCard14() {
  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Build two racks</FrameTitle>
        <p className="text-muted-foreground text-sm">
          {steps.filter(({ done }) => done).length} of {steps.length} done
        </p>
      </FrameHeader>
      <FramePanel className="p-0 text-sm">
        <ol>
          {steps.map(({ id, order, text, done }, place) => (
            <li
              className="flex min-h-13 items-center gap-3 border-t px-4 py-2 first:border-t-0"
              key={id}
            >
              <StepMark done={done} place={place + 1} />
              <p className={done ? 'text-muted-foreground' : ''}>
                {order !== undefined && <ParcelLink order={order} />} {text}
              </p>
            </li>
          ))}
        </ol>
      </FramePanel>
    </Frame>
  );
}
