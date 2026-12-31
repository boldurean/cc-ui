import type { ReactNode } from 'react';
import { FormCard } from '@/components/docs/kit/form-card';
import { type Box, box, circle } from '@/drawings/geometry';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { cn } from 'cn';

const inARow = (count: number, from: number, step: number, one: Omit<Box, 'x'>) =>
  Array.from({ length: count }, (_, place) => box({ ...one, x: from + place * step })).join('');

const Rack = () => (
  <svg className="size-full fill-background stroke-muted-foreground/64" viewBox="-23 27 246 168">
    <path d={box({ x: 8, y: 1, w: 184, h: 246, r: 5 })} />
    <path className="opacity-50" d="M22 1v246M178 1v246" />
    <g className="fill-muted">
      {[27, 56, 73].map((y) => (
        <path d={box({ x: 26, y, w: 148, h: 13, r: 2 })} key={y} />
      ))}
      <path d={box({ x: 26, y: 134, w: 148, h: 28, r: 2 })} />
      <path d={box({ x: 26, y: 166, w: 148, h: 58, r: 2 })} />
    </g>
    <path d={inARow(14, 33, 9.8, { y: 31, w: 5, h: 5, r: 1 })} />
    <path d={inARow(12, 33, 10.6, { y: 139, w: 7, h: 18, r: 1 })} />
    <path d={[47, 82.3, 117.6, 152.9].map((x) => circle(x, 195, 14)).join('')} />
    {[62.5, 79.5].map((y) => (
      <path d={`M34 ${y}h26m6 0h26m6 0h26m6 0h26`} key={y} strokeLinecap="round" strokeWidth="3" />
    ))}
    <path
      className="fill-success stroke-none"
      d={circle(166, 62.5, 1.5) + circle(166, 79.5, 1.5) + circle(166, 142, 1.5)}
    />
    <g className="stroke-primary">
      <path d={box({ x: 0.75, y: 92.75, w: 198.5, h: 34.5, r: 4 })} />
      <path className="fill-primary/6" d={box({ x: 0.75, y: 92.75, w: 198.5, h: 34.5, r: 4 })} />
      <path d={inARow(12, 14, 13.4, { y: 99, w: 9, h: 22, r: 1.5 })} />
      <path className="fill-primary stroke-none" d={circle(186, 103, 2)} />
    </g>
  </svg>
);

const ireland =
  'M144 149L155 108L152 88L152 60L171 39L167 18L152 -8L114 -13L82 -3L70 18L85 29L73 39L32 41L28 60L41 65L25 80L60 96L47 109L38 127L19 150L22 168L35 184L54 184L82 168L107 158L126 150Z';
const britain =
  'M190 -18L183 13L205 18L231 8L250 5L234 29L243 49L256 49L248 65L250 86L212 96L199 91L205 114L215 117L215 137L196 153L180 163L186 179L212 179L243 189L259 179L250 199L212 199L202 210L186 241H364L389 202L366 184L398 132L385 109L354 111L354 96L338 70L341 49L325 29L303 13L294 -18Z';

const WayMap = () => (
  <svg
    className="size-full bg-foreground/6 fill-none"
    viewBox="20 -3 336 230"
    strokeLinecap="round"
    strokeWidth="2.5"
  >
    <path className="fill-background" d={ireland + britain} />
    <path className="stroke-muted-foreground/64" d="M147 88Q96 112 77 163" strokeDasharray="1 6" />
    <path className="stroke-primary" d="M295 65Q298 132 263 187Q184 162 147 88" />
    <path className="fill-primary/12" d={circle(147, 88, 14)} />
    <path
      className="fill-primary"
      d={circle(147, 88, 7) + circle(263, 187, 5) + circle(295, 65, 5)}
    />
    <path className="fill-background stroke-muted-foreground/64" d={circle(77, 163, 5)} />
    <g className="fill-muted-foreground text-[15px] font-medium">
      <text x="306" y="70">
        Leeds
      </text>
      <text x="274" y="192">
        Bristol
      </text>
      <text textAnchor="end" x="66" y="168">
        Cork
      </text>
      <text className="fill-foreground font-semibold" textAnchor="end" x="138" y="74">
        Dublin
      </text>
    </g>
  </svg>
);

const Photo = ({ src }: { src: string }) => (
  <img alt="" className="size-full object-cover" loading="lazy" src={src} />
);

const people = [
  {
    initials: 'AQ',
    ticket: 'One fan is loud',
    time: '9:24',
    tone: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  {
    initials: 'ML',
    ticket: 'Add two disks',
    time: '10:05',
    tone: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    initials: 'FC',
    ticket: 'Label is torn',
    time: '10:40',
    tone: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
];

const servers = [
  { name: 'web-07', state: 'Healthy', variant: 'success' },
  { name: 'db-02', state: 'Almost full', variant: 'warning' },
  { name: 'mail-01', state: 'Down', variant: 'error' },
] as const;

const Rows = ({ children }: { children: ReactNode }) => (
  <ul className="flex h-full flex-col justify-center gap-3 px-3 text-sm *:flex *:h-7 *:items-center *:justify-between *:gap-2.5">
    {children}
  </ul>
);

const Tickets = () => (
  <Rows>
    {people.map(({ initials, ticket, time, tone }) => (
      <li key={initials}>
        <Avatar className="[--avatar-size:--spacing(7)]">
          <AvatarFallback className={cn('font-semibold', tone)}>{initials}</AvatarFallback>
        </Avatar>
        <span className="flex-1">{ticket}</span>
        <span className="text-xs text-muted-foreground tabular-nums">{time}</span>
      </li>
    ))}
  </Rows>
);

const Servers = () => (
  <Rows>
    {servers.map(({ name, state, variant }) => (
      <li key={name}>
        {name}
        <Badge variant={variant}>{state}</Badge>
      </li>
    ))}
  </Rows>
);

const pieces = [
  { title: 'Rack B4', note: '7 devices', content: <Rack />, onPhones: true },
  { title: 'On its way', note: 'Tomorrow', content: <WayMap /> },
  {
    title: 'Rack A7',
    note: 'Cables in',
    content: <Photo src="/pictures/cables-after.jpg" />,
    onPhones: true,
  },
  { title: 'Laptop, 14 inch', note: '€1,140', content: <Photo src="/pictures/laptop.jpg" /> },
  { title: 'Tickets', note: '3 wait', content: <Tickets />, onPhones: true },
  { title: 'Servers', note: 'Dublin', content: <Servers /> },
];

const Calm = () => (
  <div className="grid gap-3.5 p-4 @md:grid-cols-2 @md:p-5 @2xl:grid-cols-3">
    {pieces.map(({ title, note, content, onPhones }) => (
      <Frame className={cn(!onPhones && '@max-md:hidden')} key={title}>
        <FrameHeader className="h-9 flex-row items-center justify-between px-3 pt-0 pb-0.5">
          <FrameTitle>{title}</FrameTitle>
          <span className="text-xs text-muted-foreground">{note}</span>
        </FrameHeader>
        <FramePanel className="h-37 overflow-hidden p-0">{content}</FramePanel>
      </Frame>
    ))}
  </div>
);

const Named = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="mx-auto flex w-full max-w-76 flex-col items-center gap-3.5">
    {children}
    <p className="text-xs text-muted-foreground">{name}</p>
  </div>
);

const Question = ({ className }: { className?: string }) => (
  <Card className={cn('w-full', className)}>
    <CardHeader>
      <CardTitle>Restart web-07?</CardTitle>
      <CardDescription>Two apps run on it. Both are back in a minute.</CardDescription>
    </CardHeader>
    <CardFooter className="justify-end">
      <Button variant="outline">Not now</Button>
      <Button>Restart server</Button>
    </CardFooter>
  </Card>
);

const Clear = () => (
  <div className="mx-auto grid max-w-174 gap-6 p-4 @md:p-6 @xl:grid-cols-2 @2xl:gap-10 @2xl:py-11">
    <Named name="As it is">
      <Question />
    </Named>
    <Named name="With your eyes half closed">
      <Question className="blur-[5px]" />
    </Named>
  </div>
);

const apps = [
  {
    name: 'In the app for orders',
    form: {
      title: 'Book a delivery',
      label: 'Dock',
      value: 'Dock 3, Dublin',
      action: 'Book delivery',
    },
  },
  {
    name: 'In the app for laptops',
    form: { title: 'Lend a laptop', label: 'For', value: 'Tim Collins', action: 'Lend laptop' },
  },
  {
    name: 'In the app for servers',
    form: { title: 'Move a server', label: 'To rack', value: 'B2, Dublin', action: 'Move server' },
  },
];

const Consistent = () => (
  <div className="grid gap-x-4 gap-y-6 p-4 @md:p-6 @lg:grid-cols-2 @2xl:grid-cols-3 @2xl:py-8 @max-2xl:*:last:hidden">
    {apps.map(({ name, form }) => (
      <Named key={name} name={name}>
        <FormCard {...form} />
      </Named>
    ))}
  </div>
);

const Kind = () => (
  <div className="flex flex-col items-center justify-center gap-6 px-4 py-6 @xl:flex-row @2xl:gap-8 @2xl:py-9">
    <Card className="w-full max-w-70">
      <CardHeader>
        <CardTitle>Print labels</CardTitle>
      </CardHeader>
      <CardPanel>
        <Field invalid>
          <FieldLabel>How many</FieldLabel>
          <Input defaultValue="500" />
          <FieldError match>One roll has 250. Take 250, or add a roll.</FieldError>
        </Field>
      </CardPanel>
      <CardFooter>
        <CardDescription className="text-xs">Your draft is kept</CardDescription>
        <Button>Print labels</Button>
      </CardFooter>
    </Card>
    <div className="flex w-full max-w-75 items-center justify-between gap-2 rounded-lg border bg-popover py-2 ps-3.5 pe-2 text-sm font-medium shadow-lg/5 not-dark:bg-clip-padding">
      Order PO-48207 deleted
      <Button size="xs">Undo</Button>
    </div>
  </div>
);

export const principlePictures = {
  calm: <Calm />,
  clear: <Clear />,
  consistent: <Consistent />,
  kind: <Kind />,
};
