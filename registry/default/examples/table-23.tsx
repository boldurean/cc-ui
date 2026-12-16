import { Badge } from '@/registry/default/ui/badge';
import { Frame, FrameHeader, FrameTitle } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const today = 'Tue';
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] as const;

const people = [
  {
    name: 'Vasilii Boldurean',
    shifts: { Mon: 'Early', Tue: 'Early', Wed: 'Early', Thu: 'Off', Fri: 'Late' },
  },
  {
    name: 'Tim Collins',
    shifts: { Mon: 'Off', Tue: 'Late', Wed: 'Late', Thu: 'Early', Fri: 'Early' },
  },
  {
    name: 'Michael Lever',
    shifts: { Mon: 'Late', Tue: 'Off', Wed: 'Early', Thu: 'Late', Fri: 'Off' },
  },
] as const;

const tones = { Early: 'citron', Late: 'iris' } as const;

const Shift = ({ name }: { name: 'Early' | 'Late' | 'Off' }) =>
  name === 'Off' ? (
    <span className="text-muted-foreground">Off</span>
  ) : (
    <Badge className="h-7 w-full text-sm sm:h-7 sm:text-sm" variant={tones[name]}>
      {name}
    </Badge>
  );

export function Table23() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Shifts</FrameTitle>
        <p className="text-muted-foreground text-sm">14 to 18 December</p>
      </FrameHeader>
      <Table aria-label="Shifts, 14 to 18 December" variant="card">
        <TableHeader>
          <TableRow>
            <TableHead>Person</TableHead>
            {days.map((day) => (
              <TableHead
                aria-current={day === today ? 'date' : undefined}
                className="w-20 text-center font-normal aria-[current=date]:font-semibold aria-[current=date]:text-primary"
                key={day}
              >
                {day === today ? 'Today' : day}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {people.map(({ name, shifts }) => (
            <TableRow key={name}>
              <TableCell className="font-medium">{name}</TableCell>
              {days.map((day) => (
                <TableCell className="px-1 text-center" key={day}>
                  <Shift name={shifts[day]} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Frame>
  );
}
