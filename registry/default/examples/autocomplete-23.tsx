'use client';

import { PackageIcon } from 'lucide-react';
import { useId, useState } from 'react';
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from '@/registry/default/ui/autocomplete';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Label } from '@/registry/default/ui/label';
import { Textarea } from '@/registry/default/ui/textarea';

type Reason = { text: string; times: number };
type Reasons = { value: string; items: Reason[] };

// The reason that people write most often stands first.
const reasons: Reason[] = [
  { text: 'Damaged in transit', times: 4 },
  { text: 'Ordered one too many', times: 3 },
  { text: 'Wrong part in the box', times: 2 },
  { text: 'Damaged box, disk is fine', times: 1 },
];

const usedBefore = (text: string): Reasons[] => {
  const typed = text.trim().toLowerCase();
  const items = reasons.filter(
    (reason) => reason.text.toLowerCase().includes(typed) && reason.text !== text
  );
  return items.length > 0 ? [{ value: 'Used before', items }] : [];
};

const Match = ({ text, query }: { text: string; query: string }) => {
  const start = query === '' ? -1 : text.toLowerCase().indexOf(query.toLowerCase());
  if (start === -1) return text;
  const end = start + query.length;
  return (
    <>
      {text.slice(0, start)}
      <mark className="bg-transparent font-semibold text-inherit">{text.slice(start, end)}</mark>
      {text.slice(end)}
    </>
  );
};

const ReasonItem = ({ reason, query }: { reason: Reason; query: string }) => (
  <AutocompleteItem className="justify-between gap-3" value={reason}>
    <span className="min-w-0">
      <Match query={query} text={reason.text} />
    </span>
    <span className="shrink-0 text-muted-foreground text-xs">
      {reason.times === 1 ? 'Once' : `${reason.times} times`}
    </span>
  </AutocompleteItem>
);

const ReasonField = () => {
  const id = useId();
  const [text, setText] = useState('');
  const [asked, setAsked] = useState(false);
  const groups = usedBefore(text);
  // A reason in people's own words needs no list, so it goes away without a word.
  const open = asked && groups.length > 0;

  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id}>Reason for the return</Label>
      <Autocomplete
        filter={null}
        id={id}
        items={groups}
        itemToStringValue={(reason: Reason) => reason.text}
        onOpenChange={setAsked}
        onValueChange={setText}
        open={open}
        openOnInputClick
        value={text}
      >
        <AutocompleteInput
          onKeyDown={(event) => {
            // With the list closed the arrow keys move through the text, and Escape keeps it.
            if (!open) event.preventBaseUIHandler();
          }}
          placeholder="e.g. Damaged in transit"
          render={<Textarea />}
        />
        <AutocompletePopup>
          <AutocompleteList>
            {({ value, items }: Reasons) => (
              <AutocompleteGroup items={items} key={value}>
                <AutocompleteGroupLabel>{value}</AutocompleteGroupLabel>
                <AutocompleteCollection>
                  {(reason: Reason) => (
                    <ReasonItem key={reason.text} query={text.trim()} reason={reason} />
                  )}
                </AutocompleteCollection>
              </AutocompleteGroup>
            )}
          </AutocompleteList>
        </AutocompletePopup>
      </Autocomplete>
    </div>
  );
};

export function Autocomplete23() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Return to Northlink</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <div className="flex items-center gap-3 rounded-lg bg-muted px-3 py-2">
          <PackageIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <div className="min-w-0 flex-1">
            <p className="font-medium text-sm leading-5">SSD, 960 GB</p>
            <p className="text-muted-foreground text-xs leading-4">SD-018, €50 each</p>
          </div>
          <p className="shrink-0 text-sm">2 disks</p>
        </div>
        <ReasonField />
      </CardPanel>
      <CardFooter>
        <CardDescription>€100 back</CardDescription>
        <Button>Send return</Button>
      </CardFooter>
    </Card>
  );
}
