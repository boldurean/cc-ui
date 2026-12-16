import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const columns = [
  { id: 'sla', short: 'SLA', unit: '(h)', full: 'Service level agreement', hide: '' },
  { id: 'mtbf', short: 'MTBF', unit: '(h)', full: 'Mean time between failures', hide: '' },
  {
    id: 'rma',
    short: 'RMA',
    unit: '',
    full: 'Return merchandise authorization',
    hide: '@max-2xs:hidden',
  },
] as const;

const devices = [
  { code: 'SR-110', name: 'Rack server, 1U', sla: 4, mtbf: 120_000, rma: 2 },
  { code: 'SR-220', name: 'Rack server, 2U', sla: 4, mtbf: 140_000, rma: 1 },
  { code: 'SR-440', name: 'GPU server, 4U', sla: 2, mtbf: 90_000, rma: 1 },
  { code: 'SW-480', name: 'Core switch', sla: 2, mtbf: 260_000, rma: 0 },
  { code: 'FW-100', name: 'Firewall', sla: 2, mtbf: 210_000, rma: 0 },
  { code: 'DK-040', name: 'Docking station', sla: 24, mtbf: 60_000, rma: 4 },
];

const ShortWord = ({ full, short }: { full: string; short: string }) => (
  <Tooltip>
    <TooltipTrigger className="cursor-help rounded-sm underline decoration-dotted underline-offset-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:text-foreground">
      {short}
      <span className="sr-only">, {full}</span>
    </TooltipTrigger>
    <TooltipPopup>{full}</TooltipPopup>
  </Tooltip>
);

const HeadRow = () => (
  <TableRow>
    <TableHead>Device</TableHead>
    {columns.map(({ full, hide, id, short, unit }) => (
      <TableHead className={`text-right @max-sm:px-1.5 ${hide}`} key={id}>
        <ShortWord full={full} short={short} /> {unit}
      </TableHead>
    ))}
  </TableRow>
);

const DeviceRow = ({ device }: { device: (typeof devices)[number] }) => (
  <TableRow>
    <TableCell className="whitespace-normal">
      <p className="font-medium leading-5">{device.name}</p>
      <p className="text-muted-foreground text-xs leading-4">{device.code}</p>
    </TableCell>
    {columns.map(({ hide, id }) => (
      <TableCell className={`text-right @max-sm:px-1.5 ${hide}`} key={id}>
        {device[id].toLocaleString('en')}
      </TableCell>
    ))}
  </TableRow>
);

// A touch screen opens no tooltip, so there the long words stand below the table.
const LongWords = () => (
  <FrameFooter className="hidden px-4 py-3 text-xs leading-4 pointer-coarse:block">
    <dl className="flex flex-col gap-1">
      {columns.map(({ full, hide, id, short }) => (
        <div className={`flex gap-2 ${hide}`} key={id}>
          <dt className="w-10 shrink-0 font-medium">{short}</dt>
          <dd className="text-muted-foreground">{full}</dd>
        </div>
      ))}
    </dl>
  </FrameFooter>
);

export function Tooltip15() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 justify-center px-4 py-0">
        <FrameTitle>Devices we support</FrameTitle>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <TooltipProvider>
          <Table aria-label="Devices we support">
            <TableHeader>
              <HeadRow />
            </TableHeader>
            <TableBody>
              {devices.map((device) => (
                <DeviceRow device={device} key={device.code} />
              ))}
            </TableBody>
          </Table>
        </TooltipProvider>
      </FramePanel>
      <LongWords />
    </Frame>
  );
}
