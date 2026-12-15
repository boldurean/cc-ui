'use client';

import { useState } from 'react';
import {
  Select,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const deliveries = [
  {
    label: 'Our own truck',
    note: 'Thursday, with two other orders',
    price: 'Free',
    value: 'truck',
  },
  { label: 'Parcel service', note: 'Tomorrow, by the evening', price: '€12', value: 'parcel' },
  { label: 'Express courier', note: 'Tomorrow before noon', price: '€38', value: 'express' },
];

export function Select26() {
  const [delivery, setDelivery] = useState('truck');

  return (
    <div className="w-full max-w-82">
      <Select
        items={deliveries}
        onValueChange={(next) => setDelivery(next ?? delivery)}
        value={delivery}
      >
        <SelectLabel>Delivery</SelectLabel>
        <SelectTrigger>
          <SelectValue />
          <span className="text-muted-foreground tabular-nums">
            {deliveries.find(({ value }) => value === delivery)?.price}
          </span>
        </SelectTrigger>
        <SelectPopup alignItemWithTrigger={false}>
          {deliveries.map(({ label, note, price, value }) => (
            <SelectItem className="py-1.5" key={value} label={label} value={value}>
              <span className="flex items-center justify-between gap-3">
                <span className="min-w-0">
                  <span className="block font-medium text-sm leading-5">{label}</span>
                  <span className="block text-muted-foreground text-xs leading-4">{note}</span>
                </span>
                <span className="tabular-nums">{price}</span>
              </span>
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </div>
  );
}
