'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useState } from 'react';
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

export function Group20() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
          <Button className="min-w-26 sm:min-w-24" onClick={copy} variant="outline">
            {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy'}
          </Button>
        </Group>
        <output className="sr-only">{copied ? 'Link copied' : ''}</output>
      </CardPanel>
    </Card>
  );
}
