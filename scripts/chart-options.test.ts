import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const folder = new URL('../registry/default/examples/', import.meta.url);
const charts = readdirSync(folder)
  .filter((file) => file.endsWith('.tsx'))
  .map((file) => ({ file, text: readFileSync(new URL(file, folder), 'utf8') }))
  .filter(({ text }) => text.includes("from '@tanstack/charts'"));

// A chart that changes with its width is a function, and TanStack reads its tooltip only from the
// second argument. Inside of the function a tooltip is ignored without an error. The function ends
// at the first closing bracket that stands as far to the left as the line it starts on.
const insideFunction = (text: string) =>
  [...text.matchAll(/^( *).*\(\{ width \}\) => \(?\{\n([\s\S]*?)\n\1\}/gm)].map(
    ([, , body = '']) => body
  );
const answersInside = (text: string) =>
  insideFunction(text).some((body) =>
    /^ *(tooltip|focus|focusRing|svgAnimation|controls|cursor)\b/m.test(body)
  );

it('keeps what answers to people out of the function that gets the width', () => {
  expect(charts.filter(({ text }) => answersInside(text)).map(({ file }) => file)).toEqual([]);
});

it('sees a tooltip in the wrong place', () => {
  const wrong = [
    'const definition = defineChart(({ width }) => ({',
    '  marks: [barX(tickets, {',
    '    x: width,',
    '  })],',
    '  tooltip,',
    '}));',
  ].join('\n');
  expect(answersInside(wrong)).toBe(true);
  expect(answersInside(wrong.replace('=> ({', '=> {').replace('}));', '});'))).toBe(true);
});

it('finds the charts that change with their width', () => {
  expect(charts.flatMap(({ text }) => insideFunction(text)).length).toBeGreaterThan(3);
});
