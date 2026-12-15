'use client';

import { Columns3Icon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTitle, PopoverTrigger } from '@/registry/default/ui/popover';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import { Switch } from '@/registry/default/ui/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const heights = {
  low: { name: 'Low', look: 'h-8 py-0' },
  middle: { name: 'Middle', look: 'h-11 py-0' },
  tall: { name: 'Tall', look: 'h-14 py-0' },
};

const columns = [
  { id: 'place', name: 'Goes to', look: '' },
  { id: 'arrives', name: 'Arrives', look: '' },
  { id: 'total', name: 'Total', look: 'text-right' },
] as const;

const orders = [
  { id: 'PO-48221', place: 'Dublin', arrives: 'Today', total: '€1,140' },
  { id: 'PO-48219', place: 'Cork', arrives: '16 Dec', total: '€285' },
  { id: 'PO-48216', place: 'Dublin', arrives: '17 Dec', total: '€960' },
  { id: 'PO-48213', place: 'Cork', arrives: '18 Dec', total: '€480' },
];

type View = { height: keyof typeof heights; shown: string[] };
type ViewProps = { view: View; onChange: (view: View) => void };

const toggled = (list: string[], id: string) =>
  list.includes(id) ? list.filter((item) => item !== id) : [...list, id];

const RowHeight = ({ view, onChange }: ViewProps) => (
  <div className="flex flex-col gap-2 border-b p-3">
    <p className="text-muted-foreground text-xs leading-4">Row height</p>
    <SegmentedControl
      aria-label="Row height"
      className="w-full"
      render={
        <RadioGroupPrimitive
          onValueChange={(height) => onChange({ ...view, height: height as View['height'] })}
          value={view.height}
        />
      }
    >
      {Object.entries(heights).map(([id, { name }]) => (
        <SegmentedControlItem
          className="flex-1"
          key={id}
          render={<RadioPrimitive.Root value={id} />}
        >
          {name}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  </div>
);

const ColumnList = ({ view, onChange }: ViewProps) => (
  <div className="px-3 pt-3 pb-1.5">
    <p className="text-muted-foreground text-xs leading-4">Columns</p>
    <p className="flex h-9 items-center justify-between text-sm">
      Order <span className="text-muted-foreground">Always on</span>
    </p>
    {columns.map(({ id, name }) => (
      <Label className="flex h-9 justify-between font-normal" key={id}>
        {name}
        <Switch
          checked={view.shown.includes(id)}
          onCheckedChange={() => onChange({ ...view, shown: toggled(view.shown, id) })}
        />
      </Label>
    ))}
  </div>
);

const OrderTable = ({ view }: { view: View }) => {
  const shown = columns.filter(({ id }) => view.shown.includes(id));
  const { look: height } = heights[view.height];

  return (
    <Table aria-label="Open orders">
      <TableHeader>
        <TableRow>
          <TableHead>Order</TableHead>
          {shown.map(({ id, name, look }) => (
            <TableHead className={look} key={id}>
              {name}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell className={`font-medium ${height}`}>{order.id}</TableCell>
            {shown.map(({ id, look }) => (
              <TableCell className={`${height} ${look}`} key={id}>
                {order[id]}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export function Popover11() {
  const [view, setView] = useState<View>({ height: 'middle', shown: ['place', 'arrives'] });

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle>Open orders</FrameTitle>
        <Popover>
          <PopoverTrigger render={<Button size="sm" variant="outline" />}>
            <Columns3Icon aria-hidden="true" />
            View
          </PopoverTrigger>
          <PopoverPopup
            align="end"
            className="w-70 *:data-[slot=popover-viewport]:py-0 *:data-[slot=popover-viewport]:[--viewport-inline-padding:0px]"
          >
            <PopoverTitle className="sr-only">How the table looks</PopoverTitle>
            <RowHeight onChange={setView} view={view} />
            <ColumnList onChange={setView} view={view} />
          </PopoverPopup>
        </Popover>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <OrderTable view={view} />
      </FramePanel>
    </Frame>
  );
}
