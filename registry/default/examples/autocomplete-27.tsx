'use client';

import { ScanBarcodeIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Autocomplete,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from '@/registry/default/ui/autocomplete';
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Progress, ProgressIndicator, ProgressTrack } from '@/registry/default/ui/progress';

type Device = { serial: string; name: string };

const expected: Device[] = [
  { serial: 'SN-7712', name: 'Laptop, 14 inch' },
  { serial: 'SN-7715', name: 'Laptop, 14 inch' },
  { serial: 'SN-7718', name: 'Docking station' },
  { serial: 'SN-7709', name: 'Docking station' },
];

// What waits comes first, what is booked in already goes to the end.
const devicesFor = (text: string, booked: string[]): Device[] => {
  const found = expected.filter(({ serial }) => serial.includes(text));
  const isBooked = ({ serial }: Device) => booked.includes(serial);
  if (found.length === 0) return [{ serial: text, name: 'Not on the delivery note' }];
  return [...found.filter((device) => !isBooked(device)), ...found.filter(isBooked)];
};

const noteFor = (last: string, booked: string[]) => {
  if (booked.length >= expected.length) return `All ${expected.length} are booked in`;
  return last === '' ? 'Scan the label, or type what it says' : `${last} is booked in`;
};

const Serial = ({ serial, typed }: { serial: string; typed: string }) => {
  const start = serial.indexOf(typed);
  const end = start + typed.length;
  return (
    <span className="shrink-0 tabular-nums">
      {serial.slice(0, start)}
      <mark className="bg-transparent font-semibold text-inherit">{serial.slice(start, end)}</mark>
      {serial.slice(end)}
    </span>
  );
};

type SerialFieldProps = { booked: string[]; note: string; onBook: (serial: string) => void };

const SerialField = ({ booked, note, onBook }: SerialFieldProps) => {
  const [text, setText] = useState('');
  const typed = text.trim();

  return (
    <Field>
      <FieldLabel>Serial</FieldLabel>
      <Autocomplete
        autoHighlight
        filter={null}
        items={devicesFor(typed, booked)}
        itemToStringValue={({ serial }: Device) => serial}
        // A picked serial is booked in at once, and the field is empty for the next label.
        onValueChange={(next, { reason }) => {
          const isPicked = reason === 'item-press';
          setText(isPicked ? '' : next.toUpperCase());
          if (isPicked) onBook(next);
        }}
        openOnInputClick
        readOnly={booked.length >= expected.length}
        value={text}
      >
        <AutocompleteInput
          autoCapitalize="characters"
          placeholder="e.g. SN-7712"
          startAddon={<ScanBarcodeIcon />}
        />
        <AutocompletePopup>
          <AutocompleteList>
            {(device: Device) => {
              const isBooked = booked.includes(device.serial);
              return (
                <AutocompleteItem
                  className="justify-between gap-3"
                  disabled={isBooked}
                  key={device.serial}
                  value={device}
                >
                  <Serial serial={device.serial} typed={typed} />
                  <span className="min-w-0 truncate text-muted-foreground text-xs">
                    {isBooked ? 'Already booked in' : device.name}
                  </span>
                </AutocompleteItem>
              );
            }}
          </AutocompleteList>
        </AutocompletePopup>
      </Autocomplete>
      <FieldDescription aria-live="polite">{note}</FieldDescription>
    </Field>
  );
};

export function Autocomplete27() {
  const [booked, setBooked] = useState(['SN-7709']);
  const [last, setLast] = useState('');
  const progress = `${booked.length} of ${expected.length}`;

  const book = (serial: string) => {
    setBooked([...booked, serial]);
    setLast(serial);
  };

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Book in</CardTitle>
        <CardDescription>PO-48231, for floor 2</CardDescription>
        <CardAction className="text-muted-foreground text-xs tabular-nums leading-5">
          {progress}
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <Progress
          aria-label="Devices booked in"
          getAriaValueText={() => progress}
          max={expected.length}
          value={booked.length}
        >
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
        <SerialField booked={booked} note={noteFor(last, booked)} onBook={book} />
      </CardPanel>
    </Card>
  );
}
