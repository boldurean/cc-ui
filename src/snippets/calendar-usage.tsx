'use client';

import { enGB } from '@daypicker/react/locale';
import { useState } from 'react';
import { Calendar } from '@/registry/default/ui/calendar';

export const DeliveryDate = () => {
  const [date, setDate] = useState<Date>();

  return (
    <Calendar
      disabled={{ dayOfWeek: [0, 6] }}
      locale={enGB}
      mode="single"
      onSelect={setDate}
      selected={date}
    />
  );
};
