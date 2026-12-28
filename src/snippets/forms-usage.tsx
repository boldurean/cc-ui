import { revalidateLogic, useForm } from '@tanstack/react-form';
import type { FormEvent } from 'react';
import { z } from 'zod';
import { Button } from '@/registry/default/ui/button';
import { focusFirstError } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { FormField } from './form-field';

const report = z.object({
  serial: z.string().regex(/^SN-\d{4}-\d{4}$/, 'Use the format SN-1234-5678'),
});

type ReportFormProps = { onSend: (values: z.output<typeof report>) => Promise<void> };

export const ReportForm = ({ onSend }: ReportFormProps) => {
  const form = useForm({
    defaultValues: { serial: '' },
    validationLogic: revalidateLogic(),
    validators: { onDynamic: report },
    onSubmit: ({ value }) => onSend(report.parse(value)),
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { currentTarget } = event;
    await form.handleSubmit();
    focusFirstError(currentTarget);
  };

  return (
    <form className="flex flex-col gap-4" noValidate onSubmit={handleSubmit}>
      <form.Field name="serial">
        {(field) => (
          <FormField field={field} hint="On the back of the device" label="Serial number">
            <Input onValueChange={field.handleChange} value={field.state.value} />
          </FormField>
        )}
      </form.Field>
      <Button type="submit">Send report</Button>
    </form>
  );
};
