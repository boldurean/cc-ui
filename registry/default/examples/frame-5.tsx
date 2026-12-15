import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const sites = ['Leeds', 'Bristol', 'Cork', 'Dublin'] as const;

type Stock = Record<(typeof sites)[number], number>;
type Part = { id: string; name: string; stock: Stock };

const parts: Part[] = [
  {
    id: 'PC-204',
    name: 'Patch cable, 3 m',
    stock: { Leeds: 160, Bristol: 80, Cork: 60, Dublin: 40 },
  },
  {
    id: 'FC-210',
    name: 'Fiber cable, 3 m',
    stock: { Leeds: 40, Bristol: 24, Cork: 20, Dublin: 12 },
  },
  { id: 'RK-220', name: 'Rail kit, 2U', stock: { Leeds: 5, Bristol: 3, Cork: 2, Dublin: 2 } },
  { id: 'RK-300', name: 'Rail kit, 1U', stock: { Leeds: 0, Bristol: 0, Cork: 0, Dublin: 0 } },
  {
    id: 'CN-018',
    name: 'Cage nuts, 100',
    stock: { Leeds: 1200, Bristol: 600, Cork: 410, Dublin: 200 },
  },
  { id: 'SD-018', name: 'SSD, 960 GB', stock: { Leeds: 6, Bristol: 6, Cork: 4, Dublin: 2 } },
  {
    id: 'DK-040',
    name: 'Docking station',
    stock: { Leeds: 48, Bristol: 32, Cork: 16, Dublin: 24 },
  },
  { id: 'PW-112', name: 'Power cable set', stock: { Leeds: 24, Bristol: 8, Cork: 4, Dublin: 4 } },
];

const allOf = (stock: Stock) => sites.reduce((sum, site) => sum + stock[site], 0);

const bySite = (stock: Stock) =>
  sites.map((site) => `${site} ${stock[site].toLocaleString('en')}`).join(', ');

const outOfStock = parts.filter(({ stock }) => allOf(stock) === 0).length;

const PartRow = ({ part: { id, name, stock } }: { part: Part }) => {
  const all = allOf(stock);
  const ink = all === 0 ? 'text-destructive-foreground' : 'text-muted-foreground';

  return (
    <TableRow className={all === 0 ? 'bg-destructive/4 text-destructive-foreground' : undefined}>
      <TableCell className="@max-md:whitespace-normal">
        <p className="font-medium">{name}</p>
        <p className={`@md:hidden pt-1.5 text-xs leading-4 ${ink}`}>
          {all === 0 ? 'Out at every site' : bySite(stock)}
        </p>
      </TableCell>
      <TableCell className={`@max-xl:hidden ${ink}`}>{id}</TableCell>
      {sites.map((site) => (
        <TableCell className={`@max-md:hidden text-right ${ink}`} key={site}>
          {stock[site].toLocaleString('en')}
        </TableCell>
      ))}
      <TableCell className="text-right font-semibold">{all.toLocaleString('en')}</TableCell>
    </TableRow>
  );
};

export function Frame5() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Stock by site</FrameTitle>
        <p className="text-muted-foreground text-sm">
          {outOfStock} of {parts.length} parts is out
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Stock by site" className="[&_td]:py-2.25 [&_th]:h-8">
          <TableHeader>
            <TableRow>
              <TableHead>Part</TableHead>
              <TableHead className="@max-xl:hidden">Number</TableHead>
              {sites.map((site) => (
                <TableHead className="@max-md:hidden text-right" key={site}>
                  {site}
                </TableHead>
              ))}
              <TableHead className="text-right">All</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {parts.map((part) => (
              <PartRow key={part.id} part={part} />
            ))}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
