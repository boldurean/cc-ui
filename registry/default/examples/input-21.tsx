'use client';

import { LinkIcon } from 'lucide-react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

const link = 'example.com/track/PO-48213';

const words = { copied: 'Copied', failed: 'Not copied', idle: 'Copy link' };

const CopyButton = () => {
  const { copy, state } = useCopy();
  return (
    <Button className="min-w-24" onClick={() => copy(`https://${link}`)}>
      <span aria-live="polite">{words[state]}</span>
    </Button>
  );
};

export function Input21() {
  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>PO-48213 is on its way</CardTitle>
        <CardDescription>Anyone with this link can see where it is</CardDescription>
      </CardHeader>
      <CardPanel>
        <Field>
          <FieldLabel>Tracking link</FieldLabel>
          <div className="flex w-full gap-2 @max-sm:flex-col">
            <InputGroup>
              <InputGroupInput
                onFocus={(event) => event.currentTarget.select()}
                readOnly
                value={link}
              />
              <InputGroupAddon>
                <LinkIcon aria-hidden="true" />
              </InputGroupAddon>
            </InputGroup>
            <CopyButton />
          </div>
        </Field>
      </CardPanel>
      <CardFooter>
        <CardDescription>Works until the order arrives</CardDescription>
        <Button variant="outline">Send by email</Button>
      </CardFooter>
    </Card>
  );
}
