'use client';

import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const columns = [
  'Asset tag',
  'Model',
  'Site',
  'Owner',
  'State',
  'Serial number',
  'Bought on',
  'Support until',
  'Rack',
  'Last seen',
  'Room',
  'Price',
];

const startShown = ['Asset tag', 'Model', 'Site', 'Owner', 'State'];
const startPicked = ['Bought on', 'Support until'];

const pickedText = (count: number, all: number) =>
  all === 0 ? 'No columns left' : `${count} of ${all} picked`;

type ColumnListProps = {
  title: string;
  names: string[];
  picked: string[];
  onPick: (picked: string[]) => void;
};

const ColumnList = ({ title, names, picked, onPick }: ColumnListProps) => {
  const here = names.filter((name) => picked.includes(name));
  const elsewhere = picked.filter((name) => !names.includes(name));

  return (
    <div className="min-w-0">
      <Listbox
        multiple
        onValueChange={(next) => {
          onPick([...elsewhere, ...next]);
        }}
        value={here}
      >
        <ListboxLabel>{title}</ListboxLabel>
        <ListboxList className="h-52">
          {names.map((name) => (
            <ListboxItem key={name} value={name}>
              {name}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
      <p aria-live="polite" className="mt-2 text-muted-foreground text-xs tabular-nums">
        {pickedText(here.length, names.length)}
      </p>
    </div>
  );
};

export function Listbox17() {
  const [shown, setShown] = useState(startShown);
  const [picked, setPicked] = useState(startPicked);
  const available = columns.filter((name) => !shown.includes(name));
  const toShow = available.filter((name) => picked.includes(name));
  const toHide = shown.filter((name) => picked.includes(name));

  const reset = () => {
    setShown(startShown);
    setPicked(startPicked);
  };

  return (
    <div className="@container w-full max-w-2xl">
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-6 @max-lg:grid-cols-1 @max-lg:gap-4">
        <ColumnList
          names={available}
          onPick={setPicked}
          picked={picked}
          title="Available columns"
        />
        {/* What was moved stays picked on the other side, so one press brings it back. A button that
            is off keeps its focus, so people on a keyboard never lose their place. */}
        <div className="flex flex-col gap-2 @max-lg:flex-row @max-lg:justify-center">
          <Button
            disabled={toShow.length === 0}
            focusableWhenDisabled
            onClick={() => {
              setShown([...shown, ...toShow]);
            }}
            variant="outline"
          >
            Show
            <ArrowRightIcon aria-hidden="true" className="@max-lg:rotate-90" />
          </Button>
          <Button
            disabled={toHide.length === 0}
            focusableWhenDisabled
            onClick={() => {
              setShown(shown.filter((name) => !toHide.includes(name)));
            }}
            variant="outline"
          >
            <ArrowLeftIcon aria-hidden="true" className="@max-lg:rotate-90" />
            Hide
          </Button>
        </div>
        <ColumnList names={shown} onPick={setPicked} picked={picked} title="Shown columns" />
      </div>
      <div className="mt-4 flex items-center justify-end gap-2">
        <p className="flex-1 text-muted-foreground text-xs @max-xs:hidden">Table of all devices</p>
        <Button onClick={reset} variant="ghost">
          Cancel
        </Button>
        <Button disabled={shown.length === 0}>Save columns</Button>
      </div>
    </div>
  );
}
