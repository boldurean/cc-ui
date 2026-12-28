import { createElement as make } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { upTo, useSelection, type UseSelectionOptions, withMany, withOne } from './use-selection';

const racks = ['A1', 'A2', 'A3', 'A4', 'A5'];

type Selection = ReturnType<typeof useSelection<string>>;

const selectionOf = (ids: string[], options: UseSelectionOptions<string> = {}) => {
  const seen = vi.fn<(selection: Selection) => null>(() => null);
  const Probe = () => seen(useSelection(ids, options));
  renderToStaticMarkup(make(Probe));
  const selection = seen.mock.calls.at(0)?.at(0);
  if (selection === undefined) throw new Error('nothing was rendered');
  return selection;
};

describe('one of a list', () => {
  it('goes in once and comes out again', () => {
    expect(withOne(['A1'], 'A2', true)).toEqual(['A1', 'A2']);
    expect(withOne(['A1'], 'A1', true)).toEqual(['A1']);
    expect(withOne(['A1', 'A2'], 'A1', false)).toEqual(['A2']);
  });
});

describe('everything between two presses', () => {
  it('works in both directions', () => {
    expect(upTo(racks, 'A2', 'A4')).toEqual(['A2', 'A3', 'A4']);
    expect(upTo(racks, 'A4', 'A2')).toEqual(['A2', 'A3', 'A4']);
  });

  it('is only the last one when the first is not there any more', () => {
    expect(upTo(racks, null, 'A3')).toEqual(['A3']);
    expect(upTo(racks, 'B7', 'A3')).toEqual(['A3']);
  });

  it('can be taken out as well', () => {
    expect(withMany(racks, ['A2', 'A3'], false)).toEqual(['A1', 'A4', 'A5']);
  });
});

describe('the whole list', () => {
  it('has a checkbox that is empty, half or full', () => {
    const half = { checked: false, indeterminate: true };
    expect(selectionOf(racks).allCheckbox).toMatchObject({ checked: false, indeterminate: false });
    expect(selectionOf(racks, { defaultValue: ['A1'] }).allCheckbox).toMatchObject(half);
    expect(selectionOf(racks, { defaultValue: racks }).allCheckbox).toMatchObject({
      checked: true,
      indeterminate: false,
    });
  });

  it('is never full while it is empty', () => {
    expect(selectionOf([]).allCheckbox.checked).toBe(false);
  });
});

describe('what is picked', () => {
  it('comes in the order of the list, not of the presses', () => {
    expect(selectionOf(racks, { defaultValue: ['A4', 'A1'] }).picked).toEqual(['A1', 'A4']);
  });

  it('leaves out rows that are not in the list, such as deleted or filtered ones', () => {
    expect(selectionOf(['A1', 'A2'], { defaultValue: ['A2', 'A5'] }).picked).toEqual(['A2']);
  });

  it('keeps rows that a filter hides when people pick another one', () => {
    const onValueChange = vi.fn();
    selectionOf(['A1', 'A2'], { onValueChange, value: ['A5'] }).toggle('A1');
    expect(onValueChange).toHaveBeenCalledWith(['A5', 'A1']);
  });

  it('is told to the app, which can keep it itself', () => {
    const onValueChange = vi.fn();
    const selection = selectionOf(racks, { onValueChange, value: ['A1'] });
    selection.toggle('A1');
    selection.toggleAll(true);
    selection.clear();
    expect(onValueChange.mock.calls).toEqual([[[]], [racks], [[]]]);
  });
});
