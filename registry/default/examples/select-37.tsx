'use client';

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { cn } from 'cn';
import { type ReactNode, useState } from 'react';
import { buttonVariants } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from '@/registry/default/ui/pagination';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

// Name, part number and stock. The fullest shelf comes first.
const stock = [
  ['Cage nuts, 100', 'CN-018', 2410],
  ['Patch cable, 3 m', 'PC-204', 340],
  ['Fiber cable, 3 m', 'FC-210', 96],
  ['Power cable set', 'PW-112', 40],
  ['SSD, 960 GB', 'SD-018', 18],
  ['Patch cable, 1 m', 'PC-201', 18],
  ['Patch cable, 2 m', 'PC-202', 17],
  ['Fiber cable, 1 m', 'FC-205', 17],
  ['Fiber cable, 2 m', 'FC-207', 16],
  ['Cable ties, 100', 'CT-010', 16],
  ['Docking station', 'DK-040', 15],
  ['Rail kit, 1U', 'RK-300', 15],
  ['Rail kit, 2U', 'RK-220', 14],
  ['Blank panel, 1U', 'BP-101', 14],
  ['Blank panel, 2U', 'BP-102', 13],
  ['Keyboard', 'KB-020', 13],
  ['Mouse', 'MS-011', 12],
  ['Headset', 'HS-030', 12],
  ['Memory, 16 GB', 'MM-016', 12],
  ['Memory, 32 GB', 'MM-032', 11],
  ['Memory, 64 GB', 'MM-064', 10],
  ['SSD, 480 GB', 'SD-012', 10],
  ['SSD, 1.92 TB', 'SD-024', 9],
  ['SSD, 3.84 TB', 'SD-036', 8],
  ['Hard disk, 4 TB', 'HD-004', 8],
  ['Hard disk, 8 TB', 'HD-008', 8],
  ['Hard disk, 16 TB', 'HD-016', 7],
  ['Laptop, 14 inch', 'LT-140', 7],
  ['Laptop, 16 inch', 'LT-160', 6],
  ['Monitor, 24 inch', 'MO-240', 6],
  ['Monitor, 27 inch', 'MO-270', 6],
  ['Patch panel, 24 ports', 'PP-024', 5],
  ['Patch panel, 48 ports', 'PP-048', 5],
  ['Rack shelf, 1U', 'RS-101', 5],
  ['Rack shelf, 2U', 'RS-102', 4],
  ['Server fan, 80 mm', 'SF-080', 4],
  ['Server fan, 120 mm', 'SF-120', 4],
  ['Power supply, 800 W', 'PS-800', 3],
  ['Power strip, 8 sockets', 'PX-008', 3],
  ['Wi-Fi access point', 'AP-060', 3],
  ['Access switch, 24 ports', 'SW-024', 2],
  ['Access switch, 48 ports', 'SW-048', 2],
  ['Core switch, 48 ports', 'CS-048', 2],
  ['Rack server, 1U', 'SR-101', 1],
  ['Rack server, 2U', 'SR-102', 1],
  ['Rack, 42U', 'RA-042', 1],
  ['Firewall', 'FW-100', 1],
  ['Battery for the rack, 3 kVA', 'UP-003', 0],
] as const;

const sizes = [
  { value: 5, label: '5 rows' },
  { value: 10, label: '10 rows' },
  { value: 25, label: '25 rows' },
];

const StockList = ({ rows }: { rows: readonly (typeof stock)[number][] }) => (
  <ul>
    {rows.map(([name, id, amount]) => (
      <li className="flex h-12.75 items-center gap-4 border-t px-4 first:border-t-0" key={id}>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium text-sm leading-5">{name}</p>
          <p className="text-muted-foreground text-xs leading-4">{id}</p>
        </div>
        <p className="text-sm tabular-nums">
          {amount.toLocaleString('en')}
          <span className="sr-only"> in stock</span>
        </p>
      </li>
    ))}
  </ul>
);

const arrowClassName = cn(
  buttonVariants({ size: 'icon-sm', variant: 'outline' }),
  'aria-disabled:pointer-events-none aria-disabled:opacity-64'
);

type ArrowProps = {
  children: ReactNode;
  label: string;
  off: boolean;
  page: number;
  onOpen: () => void;
};

const Arrow = ({ children, label, off, page, onOpen }: ArrowProps) => (
  <PaginationItem>
    <PaginationLink
      aria-disabled={off}
      aria-label={label}
      className={arrowClassName}
      href={`?page=${page}`}
      onClick={(event) => {
        event.preventDefault();
        if (!off) onOpen();
      }}
    >
      {children}
    </PaginationLink>
  </PaginationItem>
);

type SizeProps = { size: number; onResize: (size: number) => void };

const RowsSelect = ({ size, onResize }: SizeProps) => (
  <Select items={sizes} onValueChange={(next) => onResize(next ?? size)} value={size}>
    <SelectTrigger
      aria-label="Rows on a page"
      className="w-27 min-w-0 tabular-nums @max-2xs:w-25"
      size="sm"
    >
      <SelectValue />
    </SelectTrigger>
    <SelectPopup align="end" alignItemWithTrigger={false} className="tabular-nums" side="top">
      {sizes.map(({ value, label }) => (
        <SelectItem key={value} value={value}>
          {label}
        </SelectItem>
      ))}
    </SelectPopup>
  </Select>
);

export function Select37() {
  const [size, setSize] = useState(5);
  const [first, setFirst] = useState(0);
  const rows = stock.slice(first, first + size);
  const page = first / size + 1;

  // The first part in view stays in view when the pages get longer or shorter.
  const resize = (next: number) => {
    setSize(next);
    setFirst(Math.floor(first / next) * next);
  };

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Parts in Leeds</FrameTitle>
        <p aria-hidden="true" className="text-muted-foreground text-sm">
          In stock
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        {/* As high as 5 rows, so the footer stays in its place. A new page starts at its top. */}
        <ScrollArea className="h-63.75" key={`${first}-${size}`} scrollFade>
          <StockList rows={rows} />
        </ScrollArea>
      </FramePanel>
      <FrameFooter className="flex items-center gap-3 ps-1 pe-1 pt-2 pb-1">
        <Pagination className="mx-0 w-auto">
          <PaginationContent className="gap-2">
            <Arrow
              label="Go to previous page"
              off={first === 0}
              onOpen={() => setFirst(first - size)}
              page={Math.max(page - 1, 1)}
            >
              <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />
            </Arrow>
            <Arrow
              label="Go to next page"
              off={first + size >= stock.length}
              onOpen={() => setFirst(first + size)}
              page={Math.min(page + 1, Math.ceil(stock.length / size))}
            >
              <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />
            </Arrow>
          </PaginationContent>
        </Pagination>
        <p
          aria-live="polite"
          className="me-auto whitespace-nowrap text-muted-foreground text-sm tabular-nums @max-2xs:sr-only"
        >
          {first + 1}–{first + rows.length} of {stock.length}
        </p>
        <RowsSelect onResize={resize} size={size} />
      </FrameFooter>
    </Frame>
  );
}
