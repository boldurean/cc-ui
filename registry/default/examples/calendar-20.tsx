'use client';

import { DayButton, type DayButtonProps, defaultDateLib, labelDayButton } from '@daypicker/react';
import { TruckIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Calendar } from '@/registry/default/ui/calendar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const today = new Date(2026, 11, 15);

type Delivery = {
  id: string;
  day: Date;
  time: string;
  goods: string;
  supplier: string;
  isLate?: boolean;
};

const december = (day: number) => new Date(2026, 11, day);

const deliveries: Delivery[] = [
  { id: 'PO-48184', day: december(2), time: '10:00', goods: '6 servers, 2U', supplier: 'Hartmann' },
  {
    id: 'PO-48199',
    day: december(9),
    time: '9:00',
    goods: '40 patch cables',
    supplier: 'Northlink',
  },
  {
    id: 'PO-48206',
    day: december(14),
    time: '11:00',
    goods: '8 power supplies',
    supplier: 'Hartmann',
    isLate: true,
  },
  { id: 'PO-48208', day: december(16), time: '13:00', goods: '2 switches', supplier: 'Northlink' },
  { id: 'PO-48226', day: december(22), time: '9:00', goods: '4 racks, 42U', supplier: 'Hartmann' },
  {
    id: 'PO-48221',
    day: december(22),
    time: '14:00',
    goods: '10 SSDs, 960 GB',
    supplier: 'Northlink',
  },
  { id: 'PO-48232', day: december(29), time: '10:00', goods: '12 laptops', supplier: 'Northlink' },
  {
    id: 'PO-48233',
    day: new Date(2027, 0, 12),
    time: '9:00',
    goods: '20 docks',
    supplier: 'Hartmann',
  },
];

const late = deliveries.filter(({ isLate }) => isLate);

const weekdayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const arrivingOn = (date: Date) =>
  deliveries.filter(({ day }) => defaultDateLib.isSameDay(day, date));

const isLateOn = (date: Date) => arrivingOn(date).some(({ isLate }) => isLate);

const countText = (count: number) => {
  if (count === 0) return 'No deliveries';
  return count === 1 ? '1 delivery' : `${count} deliveries`;
};

const labelDay: typeof labelDayButton = (date, ...rest) => {
  const note = `${labelDayButton(date, ...rest)}, ${countText(arrivingOn(date).length).toLowerCase()}`;
  return isLateOn(date) ? `${note}, late` : note;
};

const TruckDay = ({ children, ...props }: DayButtonProps) => (
  <DayButton {...props}>
    {children}
    {arrivingOn(props.day.date).length > 0 && <TruckIcon aria-hidden="true" className="size-3.5" />}
  </DayButton>
);

const DeliveryRow = ({ id, goods, supplier, time, isLate = false }: Delivery) => (
  <li className="flex h-14 items-center gap-3 border-t px-4">
    <div className="min-w-0 flex-1">
      <p className="truncate font-medium text-sm leading-5">{goods}</p>
      <p className="truncate text-muted-foreground text-xs leading-4">
        {id}
        <span className="@max-2xs:sr-only"> from {supplier}</span>
      </p>
    </div>
    {isLate && <Badge variant="error">Late</Badge>}
    <span className="text-muted-foreground text-sm tabular-nums">{time}</span>
  </li>
);

// Two rows of room, as many as a day ever has, so the frame keeps its height.
const DayDeliveries = ({ day }: { day: Date }) => {
  const arriving = arrivingOn(day);

  return (
    <FramePanel aria-live="polite" className="overflow-hidden p-0">
      <p className="flex h-9 items-center justify-between gap-3 px-4 text-muted-foreground text-xs">
        <span>
          {weekdayFormat.format(day)} {dayFormat.format(day)}
        </span>
        <span>{countText(arriving.length)}</span>
      </p>
      <ul className="h-28">
        {arriving.map((delivery) => (
          <DeliveryRow key={delivery.id} {...delivery} />
        ))}
      </ul>
    </FramePanel>
  );
};

export function Calendar20() {
  const [day, setDay] = useState(new Date(2026, 11, 22));

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-11 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Deliveries to Dublin</FrameTitle>
        <Badge variant="error">{late.length} late</Badge>
      </FrameHeader>
      <FramePanel className="p-4 @max-sm:p-3">
        <Calendar
          className="w-full [--cell-size:min(--spacing(8.5),calc((100cqw-2rem)/7))]"
          classNames={{
            day: 'h-auto w-auto py-px',
            day_button:
              'mx-auto h-11 w-full max-w-11 flex-col justify-start gap-0.5 pt-1.5 text-sm leading-5',
            month_grid: 'w-full table-fixed',
            today: '*:after:bottom-2.5',
          }}
          components={{ DayButton: TruckDay }}
          defaultMonth={day}
          labels={{ labelDayButton: labelDay }}
          mode="single"
          modifiers={{
            late: late.map((delivery) => delivery.day),
            past: (date) => date < today && !isLateOn(date),
          }}
          modifiersClassNames={{
            late: 'not-data-selected:*:text-destructive-foreground',
            past: 'not-data-selected:*:text-muted-foreground',
          }}
          onSelect={setDay}
          required
          selected={day}
          today={today}
          weekStartsOn={1}
        />
      </FramePanel>
      <DayDeliveries day={day} />
    </Frame>
  );
}
