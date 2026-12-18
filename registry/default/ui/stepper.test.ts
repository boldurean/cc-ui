import { createElement as make, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  Stepper,
  StepperItem,
  StepperMarker,
  StepperNote,
  StepperPanel,
  type StepperProps,
  StepperTitle,
  StepperTrigger,
} from './stepper';

type ItemProps = Parameters<typeof StepperItem>[0];

const names = ['Device', 'Person', 'Delivery', 'Check'];
const steps: ItemProps[] = names.map((_name, index) => ({ step: index + 1 }));

const html = (props: StepperProps, items = steps) =>
  renderToStaticMarkup(
    make(
      Stepper,
      props,
      ...items.map((item, index) =>
        make(
          StepperItem,
          { key: index, ...item },
          make(
            StepperTrigger,
            null,
            make(StepperMarker),
            make(StepperTitle, null, names.at(index))
          ),
          make(StepperPanel, null, `${names.at(index)} form`)
        )
      )
    )
  );
const statesIn = (markup: string) =>
  [...markup.matchAll(/data-state="(\w+)"/g)].map(([, state]) => state);
const buttonsIn = (markup: string) =>
  [...markup.matchAll(/<button[^>]*>/g)].map(([tag]) => !tag.includes(' disabled'));
const press = () => undefined;

describe('Stepper', () => {
  it('reads the states from the step people are at', () => {
    const markup = html({ value: 3 });
    expect(markup).toContain('<ol');
    expect(statesIn(markup)).toEqual(['done', 'done', 'current', 'next']);
    expect(markup.match(/aria-current="step"/g)).toHaveLength(1);
  });

  it('is only there to be read when nobody listens', () => {
    expect(html({ value: 3 })).not.toContain('<button');
  });

  it('lets people go back, and not ahead', () => {
    expect(buttonsIn(html({ onValueChange: press, value: 3 }))).toEqual([true, true, true, false]);
  });

  it('remembers how far people got when they go back', () => {
    const markup = html({ onValueChange: press, reached: 3, value: 1 });
    expect(statesIn(markup)).toEqual(['current', 'done', 'next', 'next']);
    expect(buttonsIn(markup)).toEqual([true, true, true, false]);
  });

  it('lets the app say which steps may be pressed', () => {
    const any = html({ canOpen: () => true, onValueChange: press, value: 1 });
    const none = html({ canOpen: () => false, onValueChange: press, value: 3 });
    expect(buttonsIn(any)).toEqual([true, true, true, true]);
    expect(buttonsIn(none)).toEqual([false, false, true, false]);
  });

  it('keeps a step that went wrong open to people', () => {
    const items: ItemProps[] = steps.map((item) =>
      item.step === 2 ? { ...item, state: 'failed' } : item
    );
    const markup = html({ onValueChange: press, value: 4 }, items);
    expect(statesIn(markup)).toEqual(['done', 'failed', 'done', 'current']);
    expect(buttonsIn(markup)).toEqual([true, true, true, true]);
    expect(markup).toContain('Problem:');
  });

  it('still says where people are when that step went wrong', () => {
    const markup = html({ value: 2 }, [{ step: 1 }, { state: 'failed', step: 2 }]);
    expect(statesIn(markup)).toEqual(['done', 'failed']);
    expect(markup.match(/aria-current="step"/g)).toHaveLength(1);
    expect(markup.match(/data-current=""/g)).toHaveLength(1);
  });

  it('opens one panel and keeps what is in the others', () => {
    const panels = [
      ...html({ value: 2 }).matchAll(/<section[^>]*data-slot="stepper-panel"[^>]*>/g),
    ];
    expect(panels.map(([tag]) => !tag.includes('inert=""'))).toEqual([false, true, false, false]);
    names.forEach((name) => expect(html({ value: 2 })).toContain(`${name} form`));
  });

  it('shows an icon of its own, or its sign when there is none', () => {
    const marker = (children: ReactNode) =>
      renderToStaticMarkup(
        make(
          Stepper,
          { value: 2 },
          make(StepperItem, { step: 1 }, make(StepperMarker, null, children))
        )
      );
    expect(marker(make('svg', { id: 'own' }))).toContain('id="own"');
    expect(marker(make('svg', { id: 'own' }))).not.toContain('lucide-check');
    expect(marker(false)).toContain('lucide-check');
  });

  it('folds the note away when there is nothing in it', () => {
    const note = (children: ReactNode) =>
      renderToStaticMarkup(
        make(
          Stepper,
          { value: 1 },
          make(StepperItem, { step: 1 }, make(StepperNote, null, children))
        )
      );
    expect(note('Laptop, 14 inch')).toContain('grid-rows-[1fr]');
    [undefined, false, ''].forEach((nothing) => {
      expect(note(nothing)).toContain('grid-rows-[0fr]');
      expect(note(nothing)).toContain('invisible');
    });
  });

  it('says in words what the circle shows', () => {
    const markup = html({ value: 2 });
    expect(markup.match(/Done:/g)).toHaveLength(1);
    expect(markup.match(/Not yet:/g)).toHaveLength(2);
  });
});
