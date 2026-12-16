'use client';

import { useId, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const sites = ['Cork', 'Dublin', 'Galway'];

type SiteSelectProps = {
  id?: string;
  value: string;
  // The site of the other field. A copy next to the original helps nobody.
  taken: string;
  onChange: (site: string) => void;
};

const SiteSelect = ({ id, value, taken, onChange }: SiteSelectProps) => (
  <Select onValueChange={(next) => onChange(next ?? value)} value={value}>
    <SelectTrigger id={id}>
      <SelectValue />
    </SelectTrigger>
    <SelectPopup>
      {sites
        .filter((site) => site !== taken)
        .map((site) => (
          <SelectItem key={site} value={site}>
            {site}
          </SelectItem>
        ))}
    </SelectPopup>
  </Select>
);

const KeepField = ({ onChange }: { onChange: () => void }) => {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>Keep copies for</Label>
      <InputGroup>
        <InputGroupInput
          aria-describedby={`${id}-unit`}
          autoComplete="off"
          defaultValue="30"
          id={id}
          inputMode="numeric"
          onChange={onChange}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText id={`${id}-unit`}>days</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
};

export function Label5() {
  const mainId = useId();
  const [places, setPlaces] = useState({ main: 'Dublin', backup: 'Cork' });
  const [saved, setSaved] = useState(false);
  const { main, backup } = places;

  const change = (changes: Partial<typeof places>) => {
    setPlaces({ ...places, ...changes });
    setSaved(false);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Backup</CardTitle>
        <CardDescription>Orders, tickets and rack plans</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <Label htmlFor={mainId}>Main site</Label>
          <SiteSelect
            id={mainId}
            onChange={(site) => change({ main: site })}
            taken={backup}
            value={main}
          />
        </div>
        <Field>
          <FieldLabel>
            Backup site <Badge variant="info">New</Badge>
          </FieldLabel>
          <SiteSelect onChange={(site) => change({ backup: site })} taken={main} value={backup} />
          <FieldDescription aria-live="polite">
            If {main} goes down, the copy in {backup} takes over.
          </FieldDescription>
        </Field>
        <KeepField onChange={() => setSaved(false)} />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {saved ? 'Saved, first copy tonight at 02:00' : 'First copy tonight at 02:00'}
        </CardDescription>
        <Button onClick={() => setSaved(true)}>Save</Button>
      </CardFooter>
    </Card>
  );
}
