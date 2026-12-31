'use client';

import { CableIcon, Code2Icon, GlobeIcon, LayersIcon, ZapIcon } from 'lucide-react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const cables = [
  { label: 'Copper', value: 'copper' },
  { label: 'Fiber', value: 'fiber' },
  { label: 'Power', value: 'power' },
];

const categories = [
  { icon: LayersIcon, label: 'Components', value: 'components' },
  { icon: ZapIcon, label: 'Performance', value: 'performance' },
  { icon: GlobeIcon, label: 'Network', value: 'network' },
  { icon: Code2Icon, label: 'Development', value: 'development' },
];

export function SelectIcons() {
  return (
    <div className="flex flex-col gap-6">
      <Field>
        <FieldLabel>Cable</FieldLabel>
        <Select defaultValue="copper" items={cables}>
          <SelectTrigger>
            <CableIcon aria-hidden="true" />
            <SelectValue />
          </SelectTrigger>
          <SelectPopup alignItemWithTrigger={false}>
            {cables.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </Field>
      <Field>
        <FieldLabel>Category</FieldLabel>
        <Select defaultValue={categories[0]} itemToStringValue={(item) => item.value}>
          <SelectTrigger>
            <SelectValue>
              {(item) => (
                <span className="flex items-center gap-2">
                  <item.icon />
                  <span className="truncate">{item.label}</span>
                </span>
              )}
            </SelectValue>
          </SelectTrigger>
          <SelectPopup>
            {categories.map((item) => (
              <SelectItem key={item.value} value={item}>
                <span className="flex items-center gap-2">
                  <item.icon />
                  <span className="truncate">{item.label}</span>
                </span>
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </Field>
    </div>
  );
}
