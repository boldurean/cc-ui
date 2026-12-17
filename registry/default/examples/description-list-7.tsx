'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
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
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
  };

  return (
    <Button
      aria-label={copied ? `${label} copied` : `Copy ${label.toLowerCase()}`}
      className="-me-1.5"
      onClick={copy}
      size="icon-sm"
      variant="ghost"
    >
      {copied ? <CheckIcon className="text-success-foreground" /> : <CopyIcon />}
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
