import { createElement as make } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { TimeField, type TimeFieldProps } from './time-field';

const html = (props: TimeFieldProps) => renderToStaticMarkup(make(TimeField, props));
const visibleInput = (props: TimeFieldProps) =>
  /<input[^>]*data-slot="combobox-input"[^>]*>/.exec(html(props))?.[0] ?? '';
const problemIn = (props: TimeFieldProps) =>
  /data-slot="time-field-problem">([^<]*)</.exec(html(props))?.[1];

describe('the words in the field', () => {
  it('follow the language that is passed', () => {
    expect(visibleInput({ defaultValue: '14:30', locale: 'en-GB' })).toContain('value="14:30"');
    expect(visibleInput({ defaultValue: '14:30', locale: 'en-US' })).toContain('value="2:30 PM"');
  });

  it('start with 24 hours when the server cannot know the language', () => {
    expect(visibleInput({ defaultValue: '14:30' })).toContain('value="14:30"');
  });

  it('show an example while the field is empty', () => {
    expect(visibleInput({ locale: 'en-US' })).toContain('placeholder="9:00 AM"');
  });

  it('bring the number keys only where people need no letters', () => {
    expect(visibleInput({ locale: 'en-GB' })).toContain('inputMode="numeric"');
    expect(visibleInput({ locale: 'en-US' })).not.toContain('inputMode');
  });
});

describe('the form', () => {
  it('gets the plain time, whatever people see', () => {
    const markup = html({ defaultValue: '14:30', locale: 'en-US', name: 'start' });
    expect(markup).toMatch(/<input[^>]*name="start"[^>]*value="14:30"/);
  });
});

describe('a time that does not fit', () => {
  it('says so at once', () => {
    const props = { locale: 'en-GB', max: '18:00', min: '08:00' };
    expect(problemIn({ ...props, value: '18:30' })).toBe('Not after 18:00');
    expect(problemIn({ ...props, value: '07:00' })).toBe('Not before 08:00');
    expect(problemIn({ ...props, value: '09:00' })).toBe('');
    expect(visibleInput({ ...props, value: '18:30' })).toContain('aria-invalid="true"');
  });

  it('takes the words of the app', () => {
    const problemWith = (time: string) => (time > '18:00' ? 'We close at 18:00' : undefined);
    expect(problemIn({ problemWith, value: '18:30' })).toBe('We close at 18:00');
    const messages = { tooLate: (max: string) => `Nicht nach ${max}` };
    expect(problemIn({ locale: 'de-DE', max: '18:00', messages, value: '19:00' })).toBe(
      'Nicht nach 18:00'
    );
  });
});
