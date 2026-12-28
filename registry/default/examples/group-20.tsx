'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import { Input } from '@/registry/default/ui/input';

const link = 'https://example.com/orders/48213';

const words = { copied: 'Copied', failed: 'Not copied', idle: 'Copy' };
const said = { copied: 'Link copied', failed: 'Link not copied', idle: '' };

export function Group20() {
  const { copy, state } = useCopy();

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Share order PO-48213</CardTitle>
        <CardDescription>People with the link can read it, only you can change it</CardDescription>
      </CardHeader>
      <CardPanel>
        <Group aria-label="Link to the order" className="w-full">
          <Input
            aria-label="Link"
            className="min-w-0 flex-1 *:text-ellipsis"
            onFocus={(event) => event.currentTarget.select()}
            readOnly
            value={link}
          />
          <GroupSeparator />
          <Button className="min-w-26 sm:min-w-24" onClick={() => copy(link)} variant="outline">
            {state === 'copied' ? (
              <CheckIcon aria-hidden="true" />
            ) : (
              <CopyIcon aria-hidden="true" />
            )}
            {words[state]}
          </Button>
        </Group>
        <output className="sr-only">{said[state]}</output>
      </CardPanel>
    </Card>
  );
}
