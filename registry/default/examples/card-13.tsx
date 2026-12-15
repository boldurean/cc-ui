import { CheckIcon } from 'lucide-react';
import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';

const stops = [
  { name: 'Bristol', note: '2 racks, signed by Ana', time: '9:40', state: 'done' },
  { name: 'Cardiff', note: '6 servers, 12 minutes away', time: '11:15', state: 'next' },
  { name: 'Swansea', note: '20 laptops, needs a lift', time: '13:30', state: 'later' },
] as const;

const dots = {
  done: (
    <span className="grid size-4.5 place-items-center rounded-full bg-success text-white">
      <CheckIcon aria-hidden="true" className="size-3" strokeWidth={3} />
      <span className="sr-only">Done</span>
    </span>
  ),
  next: (
    <span className="grid size-4.5 place-items-center rounded-full border-2 border-primary">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
      <span className="sr-only">Next</span>
    </span>
  ),
  later: (
    <span aria-hidden="true" className="size-4.5 rounded-full border-2 border-foreground/20" />
  ),
};

export function Card13() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Deliveries today</CardTitle>
      </CardHeader>
      <CardPanel>
        <ol>
          {stops.map(({ name, note, time, state }) => (
            <li className="group flex gap-3 text-sm" key={name}>
              <div className="flex flex-col items-center">
                {dots[state]}
                <span
                  aria-hidden="true"
                  className={`w-0.5 flex-1 group-last:hidden ${state === 'done' ? 'bg-success' : 'bg-border'}`}
                />
              </div>
              <div className="flex-1 pb-3 group-last:pb-0">
                <p className="font-medium leading-4.5">{name}</p>
                <p className="text-muted-foreground text-xs">{note}</p>
              </div>
              <time
                className={`tabular-nums leading-4.5 ${state === 'next' ? 'font-medium' : 'text-muted-foreground'}`}
              >
                {time}
              </time>
            </li>
          ))}
        </ol>
      </CardPanel>
    </Card>
  );
}
