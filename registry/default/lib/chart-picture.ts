import { renderChartImage } from '@tanstack/charts/export';

// TanStack Charts saves a chart as it stands on the page: without its title, and dark on a dark page.
// People put a picture into a mail or on a slide, so it needs both: the words and a light ground.

type Words = {
  title: string;
  /** What the numbers count, such as "December 2026, 730 in all". */
  description?: string;
  /** Where they come from and when, such as "Help desk, December 23, 2026". */
  source?: string;
};

const edge = 24;
const gap = 16;
const line = 20;

/** Where everything stands in the picture, in px. Lines of words that are not there take no room. */
export const placesOf = (
  chart: { width: number; height: number },
  { description, source }: Omit<Words, 'title'>
) => {
  const top = edge + line + (description ? line : 0) + gap;
  const end = top + chart.height;
  return {
    width: chart.width + edge * 2,
    height: end + (source ? gap + line : 0) + edge,
    left: edge,
    top,
    title: edge + 15,
    description: edge + line + 15,
    source: end + gap + 15,
  };
};

// The class .dark stands on a parent. It goes for the moment the colors are read and comes back
// before the browser paints, so nobody sees a flash.
const inLight = <Result>(target: Element, read: () => Result): Result => {
  const parents = [...target.ownerDocument.querySelectorAll('.dark')].filter((element) =>
    element.contains(target)
  );
  parents.forEach((element) => element.classList.remove('dark'));
  try {
    return read();
  } finally {
    parents.forEach((element) => element.classList.add('dark'));
  }
};

// Programs for print know no color-mix and no oklab. One painted dot gives the plain color.
const plainColors = (document: Document) => {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d', { willReadFrequently: true });
  return (color: string) => {
    if (!context || !/^(color|okl|lab|lch|var)/.test(color)) return color;
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
    const [red, green, blue, alpha = 255] = context.getImageData(0, 0, 1, 1).data;
    return `rgb(${red} ${green} ${blue} / ${(alpha / 255).toFixed(3)})`;
  };
};

// What our styles say about a part of the chart. A file has no stylesheet, so each part carries it.
const looks = ['fill', 'fill-opacity', 'stroke', 'stroke-opacity', 'stroke-width'].concat([
  'font-family',
  'font-size',
  'font-weight',
]);

const copyOf = (chart: SVGSVGElement, toPlain: (color: string) => string) => {
  const copy = chart.cloneNode(true) as SVGSVGElement;
  const parts = [...copy.querySelectorAll('*')];

  [...chart.querySelectorAll('*')].forEach((part, index) => {
    const style = getComputedStyle(part);
    const twin = parts.at(index);
    if (style.display === 'none' || part.matches('[data-ts-focus-layer]')) return twin?.remove();
    looks.forEach((look) => twin?.setAttribute(look, toPlain(style.getPropertyValue(look))));
  });
  ['class', 'style', 'tabindex'].forEach((name) => copy.removeAttribute(name));
  return copy;
};

/** A light picture of a chart with its title. `target` is the chart, or any box around it. Give the
 *  result to `downloadChartImage` or `downloadChartSvg` of TanStack Charts, or to `copyPicture`. */
export const chartPicture = (target: Element, { title, description, source }: Words) =>
  inLight(target, () => {
    const chart = target.querySelector<SVGSVGElement>('svg.ts-chart');
    if (!chart) throw new Error('There is no chart to make a picture of');

    const { ownerDocument: document } = chart;
    const { width, height } = chart.viewBox.baseVal;
    const places = placesOf({ width, height }, { description, source });
    const toPlain = plainColors(document);
    const style = getComputedStyle(chart);
    const create = (name: string, attributes: Record<string, string | number>, text = '') => {
      const element = document.createElementNS('http://www.w3.org/2000/svg', name);
      Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, `${value}`));
      element.textContent = text;
      return element;
    };

    const ink = toPlain(style.color);
    const quiet = toPlain(style.getPropertyValue('--muted-foreground').trim() || style.color);
    const words = { x: places.left, 'font-family': style.fontFamily, 'font-size': 13, fill: quiet };
    const size = { width: places.width, height: places.height };
    const copy = copyOf(chart, toPlain);
    Object.entries({ x: places.left, y: places.top, width, height, overflow: 'visible' }).forEach(
      ([key, value]) => copy.setAttribute(key, `${value}`)
    );

    const picture = create('svg', { ...size, viewBox: `0 0 ${size.width} ${size.height}` });
    const parts = [
      create('rect', { ...size, fill: '#ffffff' }),
      create(
        'text',
        { ...words, y: places.title, 'font-size': 15, 'font-weight': 600, fill: ink },
        title
      ),
      ...(description ? [create('text', { ...words, y: places.description }, description)] : []),
      copy,
      ...(source ? [create('text', { ...words, y: places.source }, source)] : []),
    ];
    parts.forEach((part) => picture.appendChild(part));
    return picture;
  });

/** Puts the picture on the clipboard. Call it right in the press: Safari allows it only there, so the
 *  picture goes in as a promise. */
export const copyPicture = (picture: Element) =>
  navigator.clipboard.write([new ClipboardItem({ 'image/png': renderChartImage(picture) })]);
