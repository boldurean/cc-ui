'use client';

import { useId, useState } from 'react';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  createComboboxItems,
} from '@/registry/default/ui/combobox';
import { Label } from '@/registry/default/ui/label';

type Warehouse = { id: string; name: string };

const warehouses: Warehouse[] = [
  { id: 'wh-central', name: 'Central warehouse' },
  { id: 'wh-north', name: 'North warehouse' },
  { id: 'wh-port', name: 'Port depot' },
  { id: 'wh-south', name: 'South warehouse' },
];

// The value is the warehouse id, as your data stores it. The field still shows the name.
const items = createComboboxItems(warehouses, {
  getLabel: (warehouse) => warehouse.name,
  getValue: (warehouse) => warehouse.id,
});

export const Combobox19 = () => {
  const id = useId();
  const [warehouseId, setWarehouseId] = useState<string | null>('wh-central');

  return (
    <Combobox items={items} onValueChange={setWarehouseId} value={warehouseId}>
      <div className="flex w-64 max-w-full flex-col items-start gap-2">
        <Label htmlFor={id}>Ship from</Label>
        <ComboboxInput id={id} placeholder="e.g. Port depot" />
        <p className="text-muted-foreground text-xs">
          Stored value: <code>{warehouseId ?? 'none'}</code>
        </p>
      </div>
      <ComboboxPopup>
        <ComboboxEmpty>No warehouses match.</ComboboxEmpty>
        <ComboboxList>
          {(warehouse: Warehouse) => (
            <ComboboxItem key={warehouse.id} value={warehouse.id}>
              {warehouse.name}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
};
