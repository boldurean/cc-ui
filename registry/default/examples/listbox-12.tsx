'use client';

import { CircleCheckIcon, InfoIcon, TriangleAlertIcon } from 'lucide-react';
import { useState } from 'react';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const kinds = {
  bad: { Icon: TriangleAlertIcon, color: 'text-warning-foreground' },
  good: { Icon: CircleCheckIcon, color: 'text-success-foreground' },
  plain: { Icon: InfoIcon, color: 'text-muted-foreground' },
};

type LogEvent = { time: string; name: string; kind: keyof typeof kinds; text: string };

const events: LogEvent[] = [
  {
    time: '6:00',
    name: 'Settings saved',
    kind: 'plain',
    text: 'The copy of every morning. It stays for 90 days, so an old state can come back.',
  },
  {
    time: '7:48',
    name: 'Line 1 went down',
    kind: 'bad',
    text: 'No signal on port 1 for 27 minutes. Line 2 took over after 40 seconds, so the office stayed online the whole time.',
  },
  {
    time: '7:49',
    name: 'Line 2 took over',
    kind: 'plain',
    text: 'Everything goes over line 2 from here on. It is half as fast as line 1.',
  },
  {
    time: '8:15',
    name: 'Line 1 came back',
    kind: 'good',
    text: 'The signal on port 1 is steady again. The firewall waits 5 minutes before it goes back to line 1.',
  },
  {
    time: '8:20',
    name: 'Line 2 back on standby',
    kind: 'good',
    text: 'Everything goes over line 1 again. Line 2 is ready for the next time.',
  },
];

const Detail = ({ event: { name, kind, text } }: { event: LogEvent }) => {
  const { Icon, color } = kinds[kind];

  return (
    <>
      <p className="flex items-center gap-2 font-semibold leading-5">
        <Icon aria-hidden="true" className={`size-4 shrink-0 ${color}`} />
        {name}
      </p>
      <p className="mt-1.5 text-muted-foreground">{text}</p>
    </>
  );
};

export function Listbox12() {
  const [time, setTime] = useState<string | null>('7:48');
  const event = events.find((one) => one.time === time);

  return (
    <div className="w-full max-w-82">
      <Listbox activateOnFocus onValueChange={setTime} value={time}>
        <ListboxLabel className="flex-col items-start gap-1">
          Firewall, today
          <span className="font-normal text-muted-foreground text-xs">
            Two lines to the internet, Dublin
          </span>
        </ListboxLabel>
        <ListboxList>
          {events.map(({ time: value, name }) => (
            <ListboxItem key={value} label={`${value} ${name}`} value={value}>
              <span className="flex gap-2">
                <span className="w-9 shrink-0 text-muted-foreground tabular-nums sm:w-8">
                  {value}
                </span>
                {name}
              </span>
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
      {/* As high as the longest text, so nothing below moves. */}
      <div aria-live="polite" className="mt-4 min-h-22 text-sm">
        {event !== undefined && <Detail event={event} />}
      </div>
    </div>
  );
}
