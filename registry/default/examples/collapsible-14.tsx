import { ChevronDownIcon } from 'lucide-react';
import { Badge } from '@/registry/default/ui/badge';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const ireland =
  'M143.7 149.2L154.8 107.8L151.6 88.1L151.6 59.6L170.6 38.9L167.4 18.1L151.6 -7.8L113.7 -13L82.1 -2.6L69.5 18.1L85.3 28.5L72.7 38.9L31.6 41.4L28.4 59.6L41.1 64.8L25.3 80.3L60 95.8L47.4 108.8L37.9 126.9L19 150.2L22.1 168.4L34.7 183.9L53.7 183.9L82.1 168.4L107.4 158L126.3 150.2Z';
const britain =
  'M189.5 -18.1L183.2 13L205.3 18.1L230.6 7.8L249.5 5.2L233.7 28.5L243.2 49.2L255.9 49.2L248 64.8L249.5 85.5L211.6 95.8L199 90.7L205.3 114L214.8 116.6L214.8 137.3L195.8 152.8L180 163.2L186.4 178.7L211.6 178.7L243.2 189.1L259 178.7L249.5 199.4L211.6 199.4L202.2 209.8L186.4 240.9L164.3 256.4L180 264.2L211.6 243.5L230.6 251.2L236.9 230.5L268.5 233.1L303.2 225.3L350.6 222.8L388.5 202L366.4 183.9L398 132.1L385.4 108.8L353.8 111.4L353.8 95.8L338 69.9L341.1 49.2L325.3 28.5L303.2 13L293.8 -18.1Z';

// The names stand over the map in percent, so they keep their size when the map shrinks.
const places = [
  { name: 'Leeds', spot: 'top-[29.5%] left-[76.6%] font-medium text-muted-foreground' },
  { name: 'Bristol', spot: 'top-[85.5%] left-[68.6%] font-medium text-muted-foreground' },
  { name: 'Dublin', spot: 'top-[33.6%] right-[65.8%] font-semibold' },
  { name: 'Cork', spot: 'top-[74.1%] right-[82.7%] font-medium text-muted-foreground' },
];

const stops = [
  { place: 'Leeds warehouse', time: 'Monday at 18:00', state: 'passed' },
  { place: 'Bristol warehouse', time: 'Today at 6:30', state: 'passed' },
  { place: 'Dublin warehouse', time: 'Today at 13:20', state: 'here' },
  { place: 'Cork warehouse', time: 'Tomorrow before 10:00', state: 'next' },
] as const;

type Stop = (typeof stops)[number];

const passedLine = 'bg-primary';
const nextLine = 'bg-foreground/16';

const looks = {
  passed: { above: passedLine, dot: 'size-2 bg-primary', below: passedLine, word: 'Passed' },
  here: {
    above: passedLine,
    dot: 'size-3 bg-primary ring-4 ring-primary/12',
    below: nextLine,
    word: null,
  },
  next: {
    above: nextLine,
    dot: 'size-2 border-[1.5px] border-muted-foreground/64',
    below: nextLine,
    word: 'Not yet',
  },
};

const RouteMap = () => (
  <div className="relative m-1 overflow-hidden rounded-[10px] bg-foreground/6">
    <svg
      aria-label="Map of the way from Leeds through Bristol and Dublin to Cork. The delivery is in Dublin."
      className="block h-auto w-full"
      fill="none"
      role="img"
      viewBox="0 0 398 220"
    >
      <g className="fill-background stroke-background" strokeLinejoin="round" strokeWidth="6">
        <path d={ireland} />
        <path d={britain} />
      </g>
      <path
        className="stroke-muted-foreground/64"
        d="M146.6 88.1Q96 112 76.8 163.2"
        strokeDasharray="1 6"
        strokeLinecap="round"
        strokeWidth="2"
      />
      <path
        className="stroke-primary"
        d="M295.3 64.8Q298 132 262.5 186.5Q184 162 146.6 88.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <g className="fill-primary">
        <circle cx="295.3" cy="64.8" r="4" />
        <circle cx="262.5" cy="186.5" r="4" />
        <circle className="fill-primary/12" cx="146.6" cy="88.1" r="12" />
        <circle className="stroke-background" cx="146.6" cy="88.1" r="6" strokeWidth="1.5" />
      </g>
      <circle
        className="fill-background stroke-muted-foreground/64"
        cx="76.8"
        cy="163.2"
        r="4"
        strokeWidth="1.5"
      />
    </svg>
    {places.map(({ name, spot }) => (
      <span aria-hidden="true" className={`absolute -translate-y-1/2 text-xs ${spot}`} key={name}>
        {name}
      </span>
    ))}
  </div>
);

const StopRow = ({ place, time, state }: Stop) => {
  const { above, dot, below, word } = looks[state];

  return (
    <li className="group/stop flex min-h-14 gap-3 px-4">
      <span aria-hidden="true" className="flex w-4 shrink-0 flex-col items-center">
        <span className={`w-0.5 flex-1 group-first/stop:opacity-0 ${above}`} />
        <span className={`shrink-0 rounded-full ${dot}`} />
        <span className={`w-0.5 flex-1 group-last/stop:opacity-0 ${below}`} />
      </span>
      <div className="flex min-w-0 flex-1 items-center justify-between gap-x-4 py-2 text-sm leading-5 @max-sm:flex-col @max-sm:items-start @max-sm:justify-center">
        <p className="flex flex-wrap items-center gap-x-2">
          <span className={state === 'here' ? 'font-semibold' : undefined}>{place}</span>
          {word === null ? (
            <Badge variant="cobalt">Here now</Badge>
          ) : (
            <span className="sr-only">{word}</span>
          )}
        </p>
        <p className="text-muted-foreground tabular-nums">{time}</p>
      </div>
    </li>
  );
};

export function Collapsible14() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>40 patch cables</FrameTitle>
        <p className="text-muted-foreground text-sm">Arrive tomorrow</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <RouteMap />
        <Collapsible defaultOpen>
          <CollapsibleTrigger className="group flex min-h-13 w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-2 text-start text-sm leading-5 outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="flex flex-1 flex-wrap gap-x-2">
              <span className="font-semibold">Leeds to Cork</span>
              <span className="text-muted-foreground">2 stops on the way</span>
            </span>
            <ChevronDownIcon
              aria-hidden="true"
              className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180 motion-reduce:transition-none"
            />
          </CollapsibleTrigger>
          <CollapsiblePanel>
            <ol className="pb-2">
              {stops.map((stop) => (
                <StopRow key={stop.place} {...stop} />
              ))}
            </ol>
          </CollapsiblePanel>
        </Collapsible>
      </FramePanel>
    </Frame>
  );
}
