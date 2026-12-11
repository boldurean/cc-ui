// Reads the theme file, so the Colors page shows the values the components really use.

export type Swatch = { step: string; hex: string };
export type Ramp = { name: string; swatches: Swatch[] };
export type Block = Record<string, string>;

const stepPattern = /--color-([a-z]+)-(\d+):\s*(#[0-9a-f]{3,8})\s*;/gi;
const declarationPattern = /^\s*(--[a-z-]+):\s*([^;]+);/gm;

export const rampsOf = (css: string): Ramp[] => {
  const entries = [...css.matchAll(stepPattern)].map(([, name = '', step = '', hex = '']) => ({
    name,
    step,
    hex: hex.toLowerCase(),
  }));
  const names = [...new Set(entries.map(({ name }) => name))];
  return names.map((name) => ({
    name,
    swatches: entries
      .filter((entry) => entry.name === name)
      .map(({ step, hex }) => ({ step, hex })),
  }));
};

export const pickRamps = (ramps: Ramp[], names: readonly string[]): Ramp[] =>
  names.flatMap((name) => ramps.filter((ramp) => ramp.name === name));

// The declarations of a top-level rule such as `:root` or `.dark`, comments left out.
export const blockOf = (css: string, selector: string): Block => {
  const start = css.indexOf(`\n${selector} {`);
  if (start < 0) return {};
  const body = css.slice(start, css.indexOf('\n}', start)).replace(/\/\*[\s\S]*?\*\//g, '');
  return Object.fromEntries(
    [...body.matchAll(declarationPattern)].map(([, name = '', value = '']) => [name, value.trim()])
  );
};

// Dark overrides only some roles, so a dark sample starts from the light ones.
export const themesOf = (css: string): { light: Block; dark: Block } => {
  const light = blockOf(css, ':root');
  return { light, dark: { ...light, ...blockOf(css, '.dark') } };
};
