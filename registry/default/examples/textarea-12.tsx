import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

const messages = [
  { hint: 'Starts with one line', text: 'Gate 2 is closed today.' },
  {
    hint: 'Grows up to 8 lines, then it scrolls',
    text: 'Gate 2 is closed today. Please use gate 4 and ring twice. Michael comes down and opens for you. The laptops for Dublin and Cork are on floor 2, so you can leave right after loading.',
  },
];

export function Textarea12() {
  return (
    <div className="@container w-full max-w-md">
      <div className="grid items-start gap-6 @sm:grid-cols-2">
        {messages.map(({ hint, text }) => (
          <Field key={hint}>
            <FieldLabel>Message to Tim</FieldLabel>
            <Textarea
              className="*:[textarea]:max-h-[calc(8lh+--spacing(3)-2px)] *:[textarea]:min-h-0 *:[textarea]:resize-none"
              defaultValue={text}
              rows={1}
            />
            <FieldDescription>{hint}</FieldDescription>
          </Field>
        ))}
      </div>
    </div>
  );
}
