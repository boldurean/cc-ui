import { Badge } from '@/registry/default/ui/badge';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const times = ['13:20', '13:40', '14:00', 'Now'];

// One degree is 10.8 units high: 27 °C sits at 21.5 and 18 °C at 118.5.
const temperaturePath =
  'M0 69C33 68.5 66 67.5 99 66.8S165 66 198 63.5S264 36.6 297 36.6S363 43 396 49.5S462 60 495 64.6S561 70 594 71.1';

const limits = [
  { label: '27°', position: 'top-[15.36%]' },
  { label: '18°', position: 'top-[84.64%]' },
];

const LiveBadge = () => (
  <Badge className="gap-1.5 ps-1.5" variant="success">
    <span aria-hidden="true" className="size-1.5 rounded-full bg-success ring-3 ring-success/20" />
    Live
  </Badge>
);

const SilentBadge = () => (
  <Badge className="gap-1.5 text-muted-foreground" variant="secondary">
    <span aria-hidden="true" className="size-1.5 rounded-full bg-muted-foreground/64" />
    No signal
  </Badge>
);

// The line stretches with the card. The dot is a plain element, so it stays round.
const TemperatureChart = () => (
  <div aria-hidden="true" className="flex gap-2 text-muted-foreground text-xs">
    <div className="min-w-0 flex-1">
      <div className="relative h-35">
        <svg className="size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 594 140">
          <path
            className="stroke-foreground/16"
            d="M0 21.5h594M0 118.5h594"
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="stroke-muted-foreground"
            d={temperaturePath}
            strokeLinejoin="round"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className="absolute top-[50.8%] right-0 size-1.75 translate-x-1/2 -translate-y-1/2 rounded-full bg-success ring-4 ring-success/20" />
      </div>
      <div className="flex justify-between tabular-nums">
        {times.map((time) => (
          <span className="last:text-foreground" key={time}>
            {time}
          </span>
        ))}
      </div>
    </div>
    <div className="relative h-35 w-7 shrink-0 text-end tabular-nums">
      {limits.map(({ label, position }) => (
        <span className={`absolute end-0 -translate-y-1/2 ${position}`} key={label}>
          {label}
        </span>
      ))}
    </div>
  </div>
);

export function Badge21() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-2.5 px-4 py-0">
        <FrameTitle>Server room, Dublin</FrameTitle>
        <LiveBadge />
        <p className="ms-auto text-muted-foreground text-sm @max-sm:hidden">Every 10 seconds</p>
      </FrameHeader>
      <FramePanel className="flex flex-col gap-3 p-4">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 text-muted-foreground text-sm">
          <p className="flex items-baseline gap-2.5">
            <strong className="font-bold text-3xl text-foreground tabular-nums leading-9 tracking-tight">
              22.4 °C
            </strong>
            18 to 27 is safe
          </p>
          <p className="pb-1">Warmest 25.6 at 13:50, the door was open</p>
        </div>
        <p className="sr-only">
          Chart of the last hour. It was 22.6 °C at 13:20, rose to 25.6 °C at 13:50 and is back at
          22.4 °C now.
        </p>
        <TemperatureChart />
      </FramePanel>
      <FrameFooter className="flex flex-wrap items-center gap-x-2.5 gap-y-1 px-4 pt-3 pb-2 text-sm">
        <p>Server room, Cork</p>
        <SilentBadge />
        <p className="text-muted-foreground">since 12:40</p>
        <p className="text-muted-foreground @sm:ms-auto">Last seen at 21.8 °C</p>
      </FrameFooter>
    </Frame>
  );
}
