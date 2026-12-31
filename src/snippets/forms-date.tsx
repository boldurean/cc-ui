import { enGB } from '@daypicker/react/locale';
import type { AnyFieldApi } from '@tanstack/react-form';
import { CalendarIcon } from 'lucide-react';
import { type ComponentProps, useId, useState } from 'react';
import { Calendar } from '@/registry/default/ui/calendar';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import { selectTriggerVariants } from '@/registry/default/ui/select';

const inWords = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' });

type DateFieldProps = {
  field: AnyFieldApi;
  label: string;
  closed?: ComponentProps<typeof Calendar>['disabled'];
};

export const DateField = ({ field, label, closed }: DateFieldProps) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const { meta, value } = field.state;
  const errors = meta.isTouched ? meta.errors : [];
  const isWrong = errors.length > 0;
  const pick = (day: Date | undefined) => {
    field.handleChange(day);
    setOpen(false);
  };

  return (
    <Field invalid={isWrong} name={field.name}>
      <FieldLabel htmlFor={id} id={`${id}-label`}>
        {label}
      </FieldLabel>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger
          aria-describedby={isWrong ? `${id}-error` : undefined}
          aria-invalid={isWrong ? true : undefined}
          aria-labelledby={`${id}-label ${id}`}
          className={selectTriggerVariants()}
          id={id}
        >
          {value ? inWords.format(value) : 'Pick a date'}
          <CalendarIcon aria-hidden="true" />
        </PopoverTrigger>
        <PopoverPopup align="start">
          <Calendar
            autoFocus
            defaultMonth={value}
            disabled={closed}
            locale={enGB}
            mode="single"
            onSelect={pick}
            selected={value}
          />
        </PopoverPopup>
      </Popover>
      <FieldError errors={errors} id={`${id}-error`} />
    </Field>
  );
};
