'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';

const facts = [
  { label: 'Serial number', value: 'SN-7731-0048' },
  { label: 'Address', value: '10.4.12.2' },
  { label: 'Name', value: 'srv-dub-a4-02' },
  { label: 'Port', value: '22' },
];

const CopyButton = ({ label, value }: { label: string; value: string }) => {
  const { copy, state } = useCopy();
  const words = {
    copied: `${label} copied`,
    failed: `${label} not copied`,
    idle: `Copy ${label.toLowerCase()}`,
  };

  return (
    <Button
      aria-label={words[state]}
      className="-me-1.5"
      onClick={() => copy(value)}
      size="icon-sm"
      variant="ghost"
    >
      {state === 'copied' ? <CheckIcon className="text-success-foreground" /> : <CopyIcon />}
    </Button>
  );
};

export function DescriptionList7() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Sign in to server 2</CardTitle>
      </CardHeader>
      <CardPanel className="pb-2.5">
        <DescriptionList>
          {facts.map(({ label, value }) => (
            <DescriptionItem key={label}>
              <DescriptionLabel>{label}</DescriptionLabel>
              <DescriptionValue action={<CopyButton label={label} value={value} />}>
                <code className="font-mono text-[0.8125rem]">{value}</code>
              </DescriptionValue>
            </DescriptionItem>
          ))}
        </DescriptionList>
      </CardPanel>
    </Card>
  );
}
