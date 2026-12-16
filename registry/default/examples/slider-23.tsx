'use client';

import type { FormEvent } from 'react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
import { Slider, SliderValue } from '@/registry/default/ui/slider';

const percent = { style: 'unit', unit: 'percent' } as const;

export function Slider23() {
  const [loading, setLoading] = useState<boolean>(false);
  const [value, setValue] = useState<number | readonly number[]>([25, 75]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    const ends = formData.getAll('humidity');
    alert(`Humidity: ${ends.join(', ')}`);
  };

  return (
    <Form className="flex w-full flex-col gap-4" onSubmit={onSubmit}>
      <Fieldset className="flex w-full flex-col items-stretch gap-3">
        <Field>
          <Slider
            getAriaLabel={(index) => (index === 0 ? 'Lowest humidity' : 'Highest humidity')}
            format={percent}
            locale="en"
            name="humidity"
            onValueChange={setValue}
            value={value}
          >
            <div className="mb-2 flex items-center justify-between gap-1">
              <FieldsetLegend>Humidity</FieldsetLegend>
              <SliderValue />
            </div>
          </Slider>
          <FieldDescription>Outside this range we send you an alert</FieldDescription>
        </Field>
      </Fieldset>
      <Button loading={loading} type="submit">
        Save range
      </Button>
    </Form>
  );
}
