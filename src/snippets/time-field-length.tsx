import { addMinutes, lengthText, minutesBetween } from '@/registry/default/lib/time';
import { TimeField } from '@/registry/default/ui/time-field';

type EndFieldProps = { start: string; onChange: (end: string | null) => void };

export const EndField = ({ start, onChange }: EndFieldProps) => (
  <TimeField
    aria-label="End"
    min={addMinutes(start, 15)}
    noteFor={(time) => lengthText(minutesBetween(start, time))}
    onValueChange={onChange}
  />
);
