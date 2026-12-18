import { createElement as make } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  type PanelLimits,
  type PanelPlace,
  placeAfterKey,
  placeAt,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useResizablePanel,
} from './resizable';

const limits: PanelLimits = { collapsed: 44, max: 400, min: 200 };
const firm: PanelLimits = { max: 400, min: 200 };
const open = (size?: number): PanelPlace => ({ isCollapsed: false, size });
const folded = (size?: number): PanelPlace => ({ isCollapsed: true, size });

describe('pulling a panel', () => {
  it('goes along between its smallest and its largest size', () => {
    expect(placeAt(260, open(300), limits)).toEqual(open(260));
    expect(placeAt(900, open(300), limits)).toEqual(open(400));
    expect(placeAt(180, open(300), limits)).toEqual(open(200));
  });

  it('folds half way below the smallest size, and remembers how large it was', () => {
    expect(placeAt(123, open(300), limits)).toEqual(open(200));
    expect(placeAt(121, open(300), limits)).toEqual(folded(300));
    expect(placeAt(-80, open(300), limits)).toEqual(folded(300));
  });

  it('opens again on the way back', () => {
    expect(placeAt(240, folded(300), limits)).toEqual(open(240));
  });

  it('never folds without a folded size', () => {
    expect(placeAt(0, open(300), firm)).toEqual(open(200));
  });

  it('keeps the smallest size when there is no room for it', () => {
    expect(placeAt(260, open(300), { max: 150, min: 200 })).toEqual(open(200));
  });
});

describe('moving a panel with the keys', () => {
  it('moves by a step, and stops at the ends', () => {
    expect(placeAfterKey('ArrowRight', 16, open(300), limits)).toEqual(open(316));
    expect(placeAfterKey('ArrowRight', 16, open(395), limits)).toEqual(open(400));
    expect(placeAfterKey('ArrowLeft', -64, open(230), limits)).toEqual(open(200));
  });

  it('folds with the next press at the smallest size, and opens with one', () => {
    expect(placeAfterKey('ArrowLeft', -16, open(200), limits)).toEqual(folded(200));
    expect(placeAfterKey('ArrowLeft', -16, folded(200), limits)).toEqual(folded(200));
    expect(placeAfterKey('ArrowRight', 16, folded(300), limits)).toEqual(open(200));
    expect(placeAfterKey('ArrowLeft', -16, open(200), firm)).toEqual(open(200));
  });

  it('goes to both ends with Home and End', () => {
    expect(placeAfterKey('Home', 0, open(300), limits)).toEqual(open(200));
    expect(placeAfterKey('End', 0, open(300), limits)).toEqual(open(400));
  });

  it('folds and opens with Enter, at the size it had', () => {
    expect(placeAfterKey('Enter', 0, open(300), limits)).toEqual(folded(300));
    expect(placeAfterKey('Enter', 0, folded(300), limits)).toEqual(open(300));
    expect(placeAfterKey('Enter', 0, open(300), firm)).toBeUndefined();
  });

  it('leaves other keys alone', () => {
    expect(placeAfterKey('Tab', 0, open(300), limits)).toBeUndefined();
  });
});

type Options = Parameters<typeof useResizablePanel>[0];

const Panels = ({ options }: { options?: Options }) => {
  const list = useResizablePanel(options);
  return make(
    ResizablePanelGroup,
    null,
    make(ResizablePanel, { panel: list }, 'Tickets'),
    make(ResizableHandle, { 'aria-label': 'Width of the list', panel: list }),
    make(ResizablePanel, { minSize: 240 }, 'Ticket')
  );
};

const html = (options?: Options) => renderToStaticMarkup(make(Panels, { options }));

describe('the handle', () => {
  it('says which panel it moves, and where that panel is', () => {
    const markup = html({ collapsedSize: 44, defaultSize: 280, maxSize: 400, minSize: 200 });
    const id = /aria-controls="([^"]+)"/.exec(markup)?.at(1);
    expect(markup).toContain(`id="${id}"`);
    expect(markup).toContain('<hr ');
    expect(markup).toContain('aria-orientation="vertical"');
    expect(markup).toContain('aria-valuenow="280"');
    expect(markup).toContain('aria-valuemin="44"');
    expect(markup).toContain('aria-valuemax="400"');
    expect(markup).toContain('aria-label="Width of the list"');
  });

  it('says no number that nobody knows yet', () => {
    const markup = html();
    expect(markup).not.toContain('aria-valuenow');
    expect(markup).not.toContain('aria-valuemax');
  });
});

describe('the panels', () => {
  it('has its size in the first HTML, so nothing moves when the page loads', () => {
    expect(html({ defaultSize: 280 })).toContain('--panel-size:280px');
    expect(html({ defaultSize: 280 })).toContain('--panel-grow:0');
    expect(html()).toContain('--panel-grow:1');
    expect(html()).toContain('--panel-min:240px');
  });

  it('can start folded', () => {
    const markup = html({ collapsedSize: 44, defaultCollapsed: true, defaultSize: 280 });
    expect(markup).toContain('data-collapsed=""');
    expect(markup).toContain('--panel-size:44px');
    expect(markup).toContain('aria-valuenow="44"');
  });

  it('starts where people left it', () => {
    const markup = html({ defaultSize: 280, savedPlace: { isCollapsed: false, size: 316 } });
    expect(markup).toContain('--panel-size:316px');
  });

  it('can be gone at the start, and then nobody hears it', () => {
    const markup = html({ collapsedSize: 0, defaultCollapsed: true, defaultSize: 280 });
    expect(markup).toContain('--panel-size:0px');
    expect(markup).toContain('invisible');
  });
});
