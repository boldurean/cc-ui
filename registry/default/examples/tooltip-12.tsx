import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const states = {
  fine: { word: 'Healthy', color: 'text-success' },
  weak: { word: 'Degraded', color: 'text-warning' },
  down: { word: 'Down', color: 'text-destructive' },
} as const;

type Device = { code: string; name: string; note: string; state: keyof typeof states };
type Slot = { units: number[]; device?: Device };

// From the top of the rack to the bottom, each with the units it takes.
const slots: Slot[] = [
  {
    units: [8],
    device: { code: 'SR-110', name: 'Rack server, 1U', note: 'Last check at 9:30', state: 'fine' },
  },
  { units: [7] },
  {
    units: [6, 5],
    device: {
      code: 'SR-220',
      name: 'Rack server, 2U',
      note: 'Fan 2 is slow since 8:40',
      state: 'weak',
    },
  },
  {
    units: [4, 3, 2, 1],
    device: { code: 'SR-440', name: 'GPU server, 4U', note: 'No answer since 9:12', state: 'down' },
  },
];

// A touch screen opens no tooltip, so the states that matter stand below the rack in words.
const troubles = slots
  .flatMap(({ device }) => (device === undefined || device.state === 'fine' ? [] : [device]))
  .map(({ code, state }) => `${code} is ${states[state].word.toLowerCase()}`)
  .join(', ');

const StateDot = ({ code, note, state }: Device) => {
  const { color, word } = states[state];

  return (
    <Tooltip>
      <TooltipTrigger
        aria-label={`${code}: ${word}, ${note}`}
        className={`grid size-6 shrink-0 cursor-default place-items-center rounded-full outline-none hover:bg-current/20 focus-visible:ring-2 focus-visible:ring-ring data-popup-open:bg-current/20 ${color}`}
      >
        <span className="size-2 rounded-full bg-current" />
      </TooltipTrigger>
      <TooltipPopup align="end">
        <p className="font-medium">{word}</p>
        <p className="text-muted-foreground">{note}</p>
      </TooltipPopup>
    </Tooltip>
  );
};

const SlotRow = ({ device, units }: Slot) => (
  <li className="flex items-center gap-2 border-t ps-4 pe-2 text-sm first:border-t-0 @max-3xs:gap-1">
    <span
      aria-hidden="true"
      className="flex w-5 shrink-0 flex-col text-muted-foreground text-xs tabular-nums"
    >
      {units.map((unit) => (
        <span className="flex h-7.5 items-center" key={unit}>
          {unit}
        </span>
      ))}
    </span>
    {device === undefined ? (
      <span className="sr-only">Free</span>
    ) : (
      <>
        <span className="min-w-0 flex-1 font-medium">{device.name}</span>
        <span className="text-muted-foreground text-xs tabular-nums">{device.code}</span>
        <StateDot {...device} />
      </>
    )}
  </li>
);

export function Tooltip12() {
  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Rack B2</FrameTitle>
        <p className="text-muted-foreground text-sm">Dublin, Hall 1</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <TooltipProvider>
          <ul aria-label="Rack B2, from top to bottom">
            {slots.map(({ device, units }) => (
              <SlotRow device={device} key={units.join()} units={units} />
            ))}
          </ul>
        </TooltipProvider>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p className="text-muted-foreground text-sm">{troubles}</p>
      </FrameFooter>
    </Frame>
  );
}
