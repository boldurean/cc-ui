import { createElement as make, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Timeline, TimelineItem, TimelineMarker, TimelineTime } from './timeline';

type ItemProps = Parameters<typeof TimelineItem>[0];

const html = (items: ItemProps[], value?: number, marker?: ReactNode) =>
  renderToStaticMarkup(
    make(
      Timeline,
      { value },
      ...items.map((props, index) =>
        make(TimelineItem, { key: index, ...props }, make(TimelineMarker, null, marker))
      )
    )
  );
const statesIn = (markup: string) =>
  [...markup.matchAll(/data-state="(\w+)"/g)].map(([, state]) => state);

describe('Timeline', () => {
  it('is a list in order, and everything in it happened', () => {
    const markup = html([{}, {}]);
    expect(markup).toContain('<ol');
    expect(statesIn(markup)).toEqual(['done', 'done']);
  });

  it('reads the states from the step that is on now', () => {
    const markup = html([{ step: 1 }, { step: 2 }, { step: 3 }], 2);
    expect(statesIn(markup)).toEqual(['done', 'current', 'next']);
    expect(markup.match(/aria-current="step"/g)).toHaveLength(1);
  });

  it('lets one event have a state of its own', () => {
    expect(statesIn(html([{ step: 1, state: 'failed' }, { step: 2 }], 2))).toEqual([
      'failed',
      'current',
    ]);
  });

  it('says in words what the marker shows', () => {
    const markup = html([{ state: 'failed' }, { state: 'next' }]);
    expect(markup).toContain('Failed:');
    expect(markup).toContain('Not yet:');
  });

  it('writes a time element only for an exact moment', () => {
    const time = (dateTime?: string) =>
      renderToStaticMarkup(make(TimelineTime, { dateTime }, 'Thursday'));
    expect(time()).toMatch(/^<span/);
    expect(time('2026-12-17')).toMatch(/^<time[^>]*dateTime="2026-12-17"/i);
  });
});
