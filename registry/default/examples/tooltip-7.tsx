'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

const days = [
  { label: 'Wed, 16 December', value: '16' },
  { label: 'Thu, 17 December', value: '17' },
  { label: 'Fri, 18 December', value: '18' },
];

const reason = 'Pick a delivery day first';

const DaySelect = ({
  day,
  onDayChange,
}: {
  day: string | null;
  onDayChange: (day: string | null) => void;
}) => (
  <Select items={days} onValueChange={onDayChange} value={day}>
    <SelectTrigger aria-label="Delivery day" className="w-auto" size="sm">
      <SelectValue placeholder="Not picked" />
    </SelectTrigger>
    <SelectPopup align="end" alignItemWithTrigger={false}>
      {days.map(({ label, value }) => (
        <SelectItem key={value} value={value}>
          {label}
        </SelectItem>
      ))}
    </SelectPopup>
  </Select>
);

// The button stays focusable while it is off, so hover and focus can both say why.
const SendButton = ({ off }: { off: boolean }) => (
  <Tooltip disabled={!off}>
    <TooltipTrigger
      closeOnClick={false}
      render={
        <Button
          aria-describedby={off ? 'send-order-reason' : undefined}
          className="data-disabled:cursor-not-allowed"
          disabled={off}
          focusableWhenDisabled
        />
      }
    >
      Send order
    </TooltipTrigger>
    <TooltipPopup align="end" side="bottom">
      {reason}
    </TooltipPopup>
  </Tooltip>
);

export function Tooltip7() {
  const [day, setDay] = useState<string | null>(null);
  const picked = days.find(({ value }) => value === day);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 justify-center px-4 py-0">
        <FrameTitle>Order from Hartmann</FrameTitle>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0 text-sm">
        <div className="flex h-11 items-center justify-between gap-3 px-4">
          <p className="text-muted-foreground">240 patch cables</p>
          <p className="font-medium tabular-nums">€960</p>
        </div>
        <div className="flex h-11 items-center justify-between gap-3 border-t ps-4 pe-2">
          <p className="text-muted-foreground">Delivery day</p>
          <DaySelect day={day} onDayChange={setDay} />
        </div>
      </FramePanel>
      <FrameFooter className="flex flex-wrap justify-end gap-2 px-1 pt-2 pb-1">
        {/* A touch screen opens no tooltip, so the reason stands here too. */}
        <p className="w-full px-3 text-muted-foreground text-xs leading-4" id="send-order-reason">
          {picked === undefined ? reason : `Arrives on ${picked.label}`}
        </p>
        <Button onClick={() => setDay(null)} variant="ghost">
          Cancel
        </Button>
        <SendButton off={day === null} />
      </FrameFooter>
    </Frame>
  );
}
