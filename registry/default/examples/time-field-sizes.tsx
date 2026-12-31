import { Field, FieldLabel } from '@/registry/default/ui/field';
import { TimeField } from '@/registry/default/ui/time-field';

const sizes = [
  { name: 'Small', size: 'sm' },
  { name: 'Default', size: 'default' },
  { name: 'Large', size: 'lg' },
] as const;

export function TimeFieldSizes() {
  return (
    <div className="flex w-full flex-col gap-4">
      {sizes.map(({ name, size }) => (
        <Field key={size}>
          <FieldLabel>{name}</FieldLabel>
          <TimeField defaultValue="09:30" locale="en-GB" size={size} />
        </Field>
      ))}
      <Field>
        <FieldLabel>Small, without the clock</FieldLabel>
        <TimeField defaultValue="09:30" locale="en-GB" showTrigger={false} size="sm" />
      </Field>
    </div>
  );
}
