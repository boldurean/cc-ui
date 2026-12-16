'use client';

import { LinkIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const link = 'example.com/48213';

const rights = [
  { label: 'Can view', note: 'People see the order but can’t change it', value: 'view' },
  { label: 'Can comment', note: 'People see the order and can leave notes', value: 'comment' },
  { label: 'Can edit', note: 'People can change the order', value: 'edit' },
];

// The group draws the border, so the trigger only keeps the line between the two parts.
const triggerClassName =
  'order-last min-h-0 w-fit min-w-0 shrink-0 self-stretch rounded-s-none border-0 border-s bg-transparent font-medium shadow-none before:hidden sm:min-h-0 dark:bg-transparent';

const ShareField = () => {
  const id = useId();
  const [right, setRight] = useState('view');

  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id}>Link to the order</Label>
      <InputGroup>
        <InputGroupInput
          aria-describedby={`${id}-note`}
          className="*:text-ellipsis"
          id={id}
          readOnly
          value={link}
        />
        <InputGroupAddon className="@max-2xs:hidden">
          <LinkIcon aria-hidden="true" />
        </InputGroupAddon>
        <Select items={rights} onValueChange={(next) => setRight(next ?? right)} value={right}>
          <SelectTrigger aria-label="What people may do" className={triggerClassName}>
            <SelectValue />
          </SelectTrigger>
          <SelectPopup align="end" alignItemWithTrigger={false}>
            {rights.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </InputGroup>
      <p aria-live="polite" className="text-muted-foreground text-xs" id={`${id}-note`}>
        {rights.find(({ value }) => value === right)?.note}
      </p>
    </div>
  );
};

export function InputGroup21() {
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="@container w-full max-w-82">
      <CardHeader>
        <CardTitle>Share order PO-48213</CardTitle>
      </CardHeader>
      <CardPanel>
        <ShareField />
      </CardPanel>
      <CardFooter>
        <CardDescription>Works until 22 December</CardDescription>
        <Button aria-live="polite" className="min-w-23" onClick={copyLink}>
          {copied ? 'Copied' : 'Copy link'}
        </Button>
      </CardFooter>
    </Card>
  );
}
