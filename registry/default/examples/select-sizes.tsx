import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const items = [
  { label: 'Next.js', value: 'next' },
  { label: 'Vite', value: 'vite' },
  { label: 'Astro', value: 'astro' },
];

const sizes = ['sm', 'default', 'lg'] as const;

export function SelectSizes() {
  return (
    <div className="flex flex-col gap-4">
      {sizes.map((size) => (
        <Select defaultValue="next" items={items} key={size}>
          <SelectTrigger aria-label="Framework" size={size}>
            <SelectValue />
          </SelectTrigger>
          <SelectPopup>
            {items.map(({ label, value }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      ))}
    </div>
  );
}
