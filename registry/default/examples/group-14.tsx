'use client';

import { SendIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

interface Currency {
  value: string;
  label: string;
}

const currencies: Currency[] = [
  {
    label: 'Euro',
    value: '€',
  },
  {
    label: 'US Dollar',
    value: '$',
  },
  {
    label: 'British Pound',
    value: '£',
  },
];

export function Group14() {
  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor="payment-amount">Amount</Label>
      <Group aria-label="Payment">
        <Group aria-label="Amount input">
          <Select defaultValue={currencies[0]} itemToStringValue={(currency) => currency.value}>
            <SelectTrigger aria-label="Currency" className="w-fit min-w-0 shrink-0">
              <SelectValue>{(currency: Currency) => currency.value}</SelectValue>
            </SelectTrigger>
            <SelectPopup className="min-w-48">
              {currencies.map((curr) => (
                <SelectItem key={curr.value} value={curr}>
                  {curr.value} <span className="ms-1">{curr.label}</span>
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
          <GroupSeparator />
          <NumberField
            className="gap-0"
            defaultValue={10}
            id="payment-amount"
            render={<NumberFieldGroup />}
          >
            <NumberFieldInput className="text-left" />
          </NumberField>
        </Group>
        <Group aria-label="Send">
          <Button aria-label="Send payment" size="icon" variant="outline">
            <SendIcon aria-hidden="true" />
          </Button>
        </Group>
      </Group>
    </div>
  );
}
