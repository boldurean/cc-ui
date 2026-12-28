'use client';

import { Form as FormPrimitive } from '@base-ui/react/form';
import type React from 'react';

export function Form({ className, ...props }: FormPrimitive.Props): React.ReactElement {
  return <FormPrimitive className={className} data-slot="form" {...props} />;
}

const takesFocus = 'input, textarea, button, [tabindex="0"], [contenteditable=true]';

const controlIn = (place: Element | null | undefined) =>
  place?.matches(takesFocus) ? place : place?.querySelector(takesFocus);

export const focusFirstError = (form: Element) => {
  const field = form.querySelector('[data-slot=field][data-invalid]');
  const control = controlIn(field?.querySelector('[aria-invalid=true]')) ?? controlIn(field);
  if (control instanceof HTMLElement) control.focus();
};

export { FormPrimitive };
