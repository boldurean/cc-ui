import { Field, FieldLabel } from '@/registry/default/ui/field';
import { PasswordField } from '@/registry/default/ui/password-field';

const sizes = [
  { size: 'sm', name: 'Small' },
  { size: 'default', name: 'Default' },
  { size: 'lg', name: 'Large' },
] as const;

export function PasswordField4() {
  return (
    <div className="flex w-full flex-col gap-4">
      {sizes.map(({ size, name }) => (
        <Field key={size}>
          <FieldLabel>{name}</FieldLabel>
          <PasswordField autoComplete="off" defaultValue="copper window" size={size} />
        </Field>
      ))}
    </div>
  );
}
