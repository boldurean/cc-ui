import { Field, FieldLabel } from '@/registry/default/ui/field';
import { TimeField } from '@/registry/default/ui/time-field';

const places = [
  { name: 'Ireland', locale: 'en-IE' },
  { name: 'United States', locale: 'en-US' },
  { name: 'Denmark', locale: 'da-DK' },
];

export function TimeField4() {
  return (
    <div className="grid w-full max-w-lg gap-4 sm:grid-cols-3">
      {places.map(({ name, locale }) => (
        <Field key={locale}>
          <FieldLabel>{name}</FieldLabel>
          <TimeField defaultValue="14:30" locale={locale} />
        </Field>
      ))}
    </div>
  );
}
