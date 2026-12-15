'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const sites = ['Leeds', 'Bristol', 'Cork', 'Dublin'];

// The last row is not a site. It picks every site, or none when all are picked.
const everySite = 'every-site';

const nextSites = (picked: string[], next: string[]) => {
  if (!next.includes(everySite)) return sites.filter((site) => next.includes(site));
  return picked.length === sites.length ? [] : sites;
};

const namesOf = (picked: string[]) => (picked.length === 0 ? 'Pick a site' : picked.join(', '));

export function Select29() {
  const [picked, setPicked] = useState(['Leeds', 'Bristol']);

  return (
    <Field className="w-full max-w-82">
      <FieldLabel>Sites in the report</FieldLabel>
      <Select multiple onValueChange={(next) => setPicked(nextSites(picked, next))} value={picked}>
        <SelectTrigger>
          <SelectValue>{namesOf}</SelectValue>
          <Badge className="tabular-nums" variant="secondary">
            {picked.length} of {sites.length}
          </Badge>
        </SelectTrigger>
        <SelectPopup alignItemWithTrigger={false}>
          {sites.map((site) => (
            <SelectItem key={site} value={site}>
              {site}
            </SelectItem>
          ))}
          <SelectSeparator />
          <SelectItem className="text-muted-foreground" value={everySite}>
            {picked.length === sites.length ? 'Clear all four' : 'Pick all four'}
          </SelectItem>
        </SelectPopup>
      </Select>
    </Field>
  );
}
