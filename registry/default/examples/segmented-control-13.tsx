import type { ReactNode } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const bays = [25, 56, 87]
  .flatMap((y) => [84, 210, 336, 462].map((x) => ({ x, y })))
  .map((place, index) => ({ ...place, disk: index + 1 }));

const ports = [
  { port: 1, x: 372 },
  { port: 2, x: 404 },
  { port: 3, x: 436 },
  { port: 4, x: 468 },
];

const supplies = [25, 70];
const vents = Array.from({ length: 10 }, (_, column) => 512 + column * 8);

const picked = 'fill-primary/12 stroke-primary stroke-[1.5]';

// The case with its two ears is the same on both sides.
const Server = ({ label, children }: { label: string; children: ReactNode }) => (
  <svg
    aria-label={label}
    className="h-auto w-full min-w-160 shrink-0 fill-muted stroke-muted-foreground/64 @max-md:-me-10"
    role="img"
    strokeLinejoin="round"
    viewBox="0 0 638 152"
  >
    <path className="fill-background" d="M39 22H24V114H39M599 22H614V114H599" />
    <rect className="fill-background" height="100" rx="4" width="560" x="39" y="18" />
    {children}
  </svg>
);

const Front = () => (
  <Server label="Front of the server with 12 disks, disk 8 is marked">
    <circle className="fill-background" cx="61" cy="38" r="8" />
    <path className="fill-none" d="M61 33v5M57.5 35.5a4.5 4.5 0 1 0 7 0" />
    <circle className="fill-success stroke-none" cx="61" cy="58" r="2" />
    <path className="fill-none" d="M54 74h14M54 80h14M54 98h14v10H54z" />
    {bays.map(({ disk, x, y }) => (
      <g key={disk}>
        <rect className={disk === 8 ? picked : ''} height="27" rx="2" width="122" x={x} y={y} />
        <path
          className={disk === 8 ? 'fill-none stroke-primary' : 'fill-none'}
          d={`M${x + 18} ${y}v27M${x + 6} ${y + 9}v9h5v-9z`}
        />
        <path
          className="fill-none stroke-input"
          d={`M${x + 28} ${y + 9}h74M${x + 28} ${y + 18}h74`}
          strokeDasharray="4 4"
          strokeWidth="2"
        />
        <circle className="fill-success stroke-none" cx={x + 112} cy={y + 13.5} r="2" />
      </g>
    ))}
  </Server>
);

const Supply = ({ y }: { y: number }) => (
  <g transform={`translate(0 ${y})`}>
    <path d="M49 0H157V41H49Z" />
    <circle className="fill-background" cx="72" cy="20.5" r="14" />
    <path className="stroke-input" d="M72 6.5V34.5M58 20.5H86" />
    <path className="fill-background" d="M100 12H126V29H100ZM107 18V23M113 18V23M119 18V23" />
    <circle className="fill-success stroke-none" cx="144" cy="20.5" r="2" />
  </g>
);

const Port = ({ port, x }: { port: number; x: number }) => (
  <g>
    <path className={port === 2 ? picked : ''} d={`M${x} 84h24v20h-24ZM${x + 6} 104v-5h12v5`} />
    <text
      className={`stroke-none text-[.6875rem] ${port === 2 ? 'fill-primary font-semibold' : 'fill-muted-foreground'}`}
      textAnchor="middle"
      x={x + 12}
      y="77"
    >
      {port}
    </text>
  </g>
);

const Back = () => (
  <Server label="Back of the server with 4 network ports, a cable is in port 2">
    {supplies.map((y) => (
      <Supply key={y} y={y} />
    ))}
    <path d="M172 28H334V37H172ZM172 42H334V51H172ZM172 56H334V65H172Z" />
    <path
      className="stroke-input"
      d="M180 32.5H316M180 46.5H316M180 60.5H316"
      strokeDasharray="4 4"
      strokeWidth="2"
    />
    <path d="M174 84H214L210 104H178Z" />
    <path
      d="M184 91h.01M191 91h.01M198 91h.01M205 91h.01M187 97h.01M194 97h.01M201 97h.01"
      strokeLinecap="round"
      strokeWidth="2.5"
    />
    <path d="M230 83H254V91H230ZM230 96H254V104H230ZM234 87H250M234 100H250M272 84H296V104H272ZM278 104V99H290V104" />
    {ports.map(({ port, x }) => (
      <Port key={port} port={port} x={x} />
    ))}
    <path
      className="fill-none stroke-primary"
      d="M416 102V128C416 136 422 140 430 140H638"
      strokeLinecap="round"
      strokeWidth="2"
    />
    <path
      className="stroke-input"
      d={vents.map((x) => `M${x} 30V106`).join('')}
      strokeDasharray="1 7"
      strokeLinecap="round"
      strokeWidth="3"
    />
  </Server>
);

const sides = [
  {
    id: 'front',
    name: 'Front',
    Drawing: Front,
    part: 'Disk 8',
    note: 'SSD, 960 GB, new since 10 December',
    state: 'Working',
  },
  {
    id: 'back',
    name: 'Back',
    Drawing: Back,
    part: 'Port 2',
    note: 'Patch cable to the core switch, port 14',
    state: 'Connected',
  },
];

export function SegmentedControl13() {
  return (
    <Tabs className="w-full max-w-2xl" defaultValue="back">
      <Frame className="@container">
        <FrameHeader className="h-12 flex-row items-center gap-2 py-0 ps-4 pe-2">
          <FrameTitle>Rack server, 2U</FrameTitle>
          <p className="flex-1 text-muted-foreground text-sm">
            <span className="@max-xs:sr-only">SR-220</span>
          </p>
          <TabsList aria-label="Side of the server" size="sm">
            {sides.map(({ id, name }) => (
              <TabsTab className="@max-xs:px-1.5 @max-xs:text-sm" key={id} value={id}>
                {name}
              </TabsTab>
            ))}
          </TabsList>
        </FrameHeader>
        {sides.map(({ id, Drawing, part, note, state }) => (
          <TabsPanel key={id} value={id}>
            <FramePanel className="overflow-hidden p-1">
              <div className="flex justify-end overflow-hidden rounded-lg bg-muted/72">
                <Drawing />
              </div>
              <div className="flex items-center justify-between gap-3 px-3 py-3">
                <div>
                  <p className="font-medium text-sm leading-5">{part}</p>
                  <p className="text-muted-foreground text-xs leading-4">{note}</p>
                </div>
                <Badge variant="success">{state}</Badge>
              </div>
            </FramePanel>
          </TabsPanel>
        ))}
      </Frame>
    </Tabs>
  );
}
