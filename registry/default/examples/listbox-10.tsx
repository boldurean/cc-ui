'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/registry/default/ui/listbox';

const groups = [
  {
    name: 'Most ordered',
    keyboards: [
      { name: 'Irish', stock: 6 },
      { name: 'German', stock: 4 },
      { name: 'US English', stock: 9 },
    ],
  },
  {
    name: 'All others',
    keyboards: [
      { name: 'Belgian', stock: 1 },
      { name: 'Danish', stock: 2 },
      { name: 'Dutch', stock: 3 },
      { name: 'Finnish', stock: 0 },
      { name: 'French', stock: 5 },
      { name: 'Italian', stock: 2 },
      { name: 'Norwegian', stock: 0 },
      { name: 'Polish', stock: 1 },
      { name: 'Portuguese', stock: 0 },
      { name: 'Spanish', stock: 3 },
      { name: 'Swedish', stock: 2 },
      { name: 'Swiss', stock: 1 },
    ],
  },
];

const keyboards = groups.flatMap(({ keyboards: ofGroup }) => ofGroup);

const stockText = (stock = 0) => {
  if (stock === 0) return 'None in stock, comes on 22 December';
  return `${stock} ${stock === 1 ? 'laptop' : 'laptops'} in stock`;
};

export function Listbox10() {
  const [keyboard, setKeyboard] = useState<string | null>('Irish');
  const picked = keyboards.find(({ name }) => name === keyboard);

  return (
    <div className="w-full max-w-82">
      <Listbox onValueChange={setKeyboard} value={keyboard}>
        <ListboxLabel className="flex-col items-start gap-1">
          Keyboard
          <span className="font-normal text-muted-foreground text-xs">Laptop, 14 inch</span>
        </ListboxLabel>
        <ListboxList className="max-h-52">
          {groups.map(({ name: group, keyboards: ofGroup }) => (
            <ListboxGroup key={group}>
              <ListboxGroupLabel>{group}</ListboxGroupLabel>
              {ofGroup.map(({ name }) => (
                <ListboxItem key={name} value={name}>
                  {name}
                </ListboxItem>
              ))}
            </ListboxGroup>
          ))}
        </ListboxList>
      </Listbox>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p aria-live="polite" className="text-muted-foreground text-xs">
          {stockText(picked?.stock)}
        </p>
        <Button disabled={picked === undefined}>Add to order</Button>
      </div>
    </div>
  );
}
