import type { ReactNode } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Frame } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { Skeleton } from '@/registry/default/ui/skeleton';
import { Switch } from '@/registry/default/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';
import {
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';
import {
  ArrowDownIcon,
  CheckIcon,
  CircleCheckIcon,
  CopyIcon,
  PrinterIcon,
  Trash2Icon,
  TriangleAlertIcon,
} from 'lucide-react';

// One picture for each job on the introduction, made of our own parts. What opens over a page stands
// still here, so people see it without a press.

const Question = () => (
  <Card className="w-full max-w-92 shadow-lg/8">
    <CardHeader>
      <CardTitle>Delete 3 backups?</CardTitle>
      <CardDescription>Nobody can bring them back.</CardDescription>
    </CardHeader>
    <CardFooter className="justify-end">
      <Button variant="outline">Cancel</Button>
      <Button variant="destructive">Delete backups</Button>
    </CardFooter>
  </Card>
);

const Message = () => (
  <div className="flex w-full max-w-76 items-center gap-2.5 rounded-lg border bg-popover py-2.5 ps-3.5 pe-2.5 text-sm shadow-lg/8">
    <CircleCheckIcon className="size-4 shrink-0 text-success-foreground" />
    <span className="flex-1 font-medium">Order 4821 archived</span>
    <Button size="xs">Undo</Button>
  </div>
);

const sites = ['Leeds', 'Leicester'];

const Search = () => (
  <div className="flex w-full max-w-64 flex-col gap-1">
    <Field>
      <FieldLabel>Site</FieldLabel>
      <Input defaultValue="Le" />
    </Field>
    <ul className="rounded-lg border bg-popover p-1 text-sm shadow-lg/8">
      {sites.map((site, index) => (
        <li
          className={`flex h-8 items-center justify-between rounded-md px-2.5 ${index === 0 ? 'bg-accent' : ''}`}
          key={site}
        >
          {site}
          {index === 0 ? <CheckIcon className="size-4" /> : null}
        </li>
      ))}
    </ul>
  </div>
);

const steps = [
  { title: 'Ordered', time: '5 December' },
  { title: 'On its way to Dublin', time: 'Today' },
  { title: 'Arrives in hall 1', time: 'Thursday' },
];

const Order = () => (
  <Card className="w-full max-w-92">
    <CardPanel>
      <Timeline value={2}>
        {steps.map(({ title, time }, index) => (
          <TimelineItem key={title} step={index + 1}>
            <TimelineMarker />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTitle>{title}</TimelineTitle>
                <TimelineTime>{time}</TimelineTime>
              </TimelineHeader>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </CardPanel>
  </Card>
);

const servers = [
  { name: 'SR-440', site: 'Dublin', used: '91%' },
  { name: 'SR-118', site: 'Dublin', used: '74%' },
  { name: 'SR-220', site: 'Leeds', used: '62%' },
];

const Servers = () => (
  <Frame className="w-full max-w-92">
    <div className="px-1 pt-1 pb-2">
      <Input aria-label="Find a server" placeholder="Find a server" />
    </div>
    <Table variant="card">
      <TableHeader>
        <TableRow>
          <TableHead>Server</TableHead>
          <TableHead className="max-[22rem]:hidden">Site</TableHead>
          <TableHead className="text-end">
            <span className="inline-flex items-center gap-1">
              Disk in use
              <ArrowDownIcon className="size-3.5" />
            </span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {servers.map(({ name, site, used }) => (
          <TableRow key={name}>
            <TableCell className="font-medium">{name}</TableCell>
            <TableCell className="max-[22rem]:hidden">{site}</TableCell>
            <TableCell className="text-end">{used}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </Frame>
);

const tickets = [212, 188, 246, 291, 274, 318];
const places = tickets.map((count, index) => `${index * 52 + 10} ${110 - count / 3.6}`);

const Tickets = () => (
  <Card className="w-full max-w-92">
    <CardHeader>
      <CardTitle>New tickets</CardTitle>
      <CardDescription>Dublin, July to December</CardDescription>
    </CardHeader>
    <CardPanel>
      <svg className="w-full fill-none" viewBox="0 0 280 114">
        <path className="stroke-border" d="M0 14H280M0 62H280M0 110H280" />
        <path className="stroke-(--chart-petrol) stroke-2" d={`M${places.join(' ')}`} />
      </svg>
    </CardPanel>
  </Card>
);

const Answers = () => (
  <Card className="w-full max-w-92">
    <CardHeader>
      <CardTitle>Laptop for a new starter</CardTitle>
    </CardHeader>
    <CardPanel className="grid grid-cols-2 gap-3">
      <Field>
        <FieldLabel>For</FieldLabel>
        <Input defaultValue="Tim Collins" />
      </Field>
      <Field>
        <FieldLabel>Approved by</FieldLabel>
        <Input defaultValue="Anthony Quane" />
      </Field>
    </CardPanel>
    <CardFooter className="justify-end">
      <Button>Order laptop</Button>
    </CardFooter>
  </Card>
);

const lines = ['w-24', 'w-full', 'w-full', 'w-full', 'w-full', 'w-full'];
const facts = [
  { label: 'Rack', value: 'D2' },
  { label: 'Address', value: '10.4.12.40' },
  { label: 'Disk', value: '91% in use' },
];

const Details = () => (
  <div className="relative size-full max-w-104 overflow-hidden rounded-lg border bg-background">
    <div className="flex flex-col gap-5 p-5">
      {lines.map((width, index) => (
        // Plain strokes for the page behind, all the same and never in another order.
        <span className={`h-2 rounded-xs bg-foreground/8 ${width}`} key={`${index + 1} ${width}`} />
      ))}
    </div>
    <span className="absolute inset-0 bg-black/10 dark:bg-black/40" />
    <div className="absolute inset-y-1.5 end-1.5 w-54 rounded-md border bg-popover p-4 shadow-lg/8">
      <p className="font-semibold text-sm">SR-440</p>
      <DescriptionList className="mt-1" layout="between">
        {facts.map(({ label, value }) => (
          <DescriptionItem key={label}>
            <DescriptionLabel>{label}</DescriptionLabel>
            <DescriptionValue>{value}</DescriptionValue>
          </DescriptionItem>
        ))}
      </DescriptionList>
    </div>
  </div>
);

const Warning = () => (
  <Alert className="w-full max-w-92" variant="warning">
    <TriangleAlertIcon />
    <AlertTitle>Only 3 disks left</AlertTitle>
    <AlertDescription>The next ones come on Tuesday.</AlertDescription>
  </Alert>
);

const Turn = () => (
  <Card className="w-full max-w-76">
    <CardPanel className="flex items-center justify-between gap-3 px-5 py-4">
      <div>
        <p className="font-medium text-sm">Night alarm</p>
        <p className="text-muted-foreground text-sm">On from 22:00 to 06:00</p>
      </div>
      <Switch aria-label="Night alarm" defaultChecked />
    </CardPanel>
  </Card>
);

const widths = ['w-40', 'w-32', 'w-44'];

const Loading = () => (
  <Card className="w-full max-w-76">
    <CardPanel className="flex flex-col gap-4">
      {widths.map((width) => (
        <div className="flex items-center gap-3" key={width}>
          <Skeleton className="size-9 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className={`h-3 ${width}`} />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
      ))}
    </CardPanel>
  </Card>
);

const Name = () => (
  <div className="relative flex gap-1 rounded-lg border bg-background p-1">
    <span className="absolute inset-x-0 -top-8 mx-auto w-fit rounded-md border bg-popover px-2 py-1 text-xs shadow-md/5">
      Print label
    </span>
    <Button aria-label="Copy" size="icon" variant="ghost">
      <CopyIcon />
    </Button>
    <Button aria-label="Print label" className="bg-accent" size="icon" variant="ghost">
      <PrinterIcon />
    </Button>
    <Button aria-label="Delete" size="icon" variant="ghost">
      <Trash2Icon />
    </Button>
  </div>
);

/** By the name of the component, as in its address. */
export const jobPictures: Partial<Record<string, ReactNode>> = {
  alert: <Warning />,
  'alert-dialog': <Question />,
  combobox: <Search />,
  charts: <Tickets />,
  'data-table': <Servers />,
  form: <Answers />,
  sheet: <Details />,
  skeleton: <Loading />,
  switch: <Turn />,
  timeline: <Order />,
  toast: <Message />,
  tooltip: <Name />,
};
