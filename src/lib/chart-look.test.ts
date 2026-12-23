import { readFileSync } from 'node:fs';
import { barY, colorLegend, defineChart } from '@tanstack/charts';
import { type BrushRange, type BrushXChange, brushX } from '@tanstack/charts/interaction/brush';
import { controlledSignal } from '@tanstack/charts/interaction/signal';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Chart } from '@/registry/default/ui/charts';

// Our look finds the parts of a chart by the names TanStack Charts gives them. These names are not
// a promise of theirs. When a new version renames one, a test here fails before anybody sees it.
const source = readFileSync('registry/default/ui/charts.tsx', 'utf8');
const packageFile = (name: string) =>
  readFileSync(`node_modules/@tanstack/charts/dist/${name}.js`, 'utf8');

const hours = [
  { hour: 1, load: 20, server: 'SRV-01' },
  { hour: 2, load: 40, server: 'SRV-02' },
];
const definition = defineChart({
  marks: [barY(hours, { x: 'hour', y: 'load', color: 'server' })],
  scales: {
    x: { scale: scaleLinear().domain([0, 3]) },
    y: { scale: scaleLinear().domain([0, 50]), grid: true },
  },
  color: { legend: colorLegend() },
  controls: [
    brushX({
      range: controlledSignal<BrushRange<number>, BrushXChange<number>>(
        { start: 1, end: 2 },
        () => undefined
      ),
      values: [0, 1, 2, 3],
      ariaLabel: 'Hours',
    }),
  ],
});
const html = renderToStaticMarkup(createElement(Chart, { ariaLabel: 'Load', definition }));

describe('the look of the charts', () => {
  it.each(['grid', 'axes', 'legend'])('finds the %s by the end of its class', (part) => {
    expect(html).toMatch(new RegExp(`class="[^"]*${part}"`));
  });

  it.each(['handle', 'handle--start', 'handle--end', 'selection'])('finds the %s', (part) => {
    expect(html).toMatch(new RegExp(`class="(?:[^"]* )?${part}(?: [^"]*)?"`));
  });

  it('hides only axis lines without a color of their own', () => {
    expect(html).toContain('stroke="currentColor"');
  });

  it('finds the title of a tooltip and the frame of a zoom', () => {
    expect(packageFile('tooltip')).toMatch(/title["'`]/);
    expect(packageFile('interaction-zoom')).toContain('zoomActive');
  });

  it('finds the tiles of a treemap and the bands of a Sankey chart', () => {
    expect(packageFile('hierarchy-treemap')).toContain('ts-chart__treemap');
    expect(packageFile('link')).toContain('"ts-chart__link"');
  });

  it('sets only variables that TanStack Charts reads', () => {
    const variables = [...new Set(source.match(/--ts-chart-[a-z0-9-]+(?=:)/g))];
    const files = `${packageFile('scene')}${packageFile('tooltip')}`;

    expect(variables.length).toBeGreaterThan(10);
    expect(variables.filter((variable) => !files.includes(variable))).toEqual([]);
  });
});
