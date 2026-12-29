import postcss from 'postcss';

const squash = (text) => text.replace(/\s+/g, ' ').trim();

const isComment = (node) => node.type === 'comment';

const declarationsOf = (container) => container.nodes.filter((node) => node.type === 'decl');
const asObject = (declarations) =>
  Object.fromEntries(declarations.map((node) => [node.prop, squash(node.value)]));

const blockKey = (node) =>
  node.type === 'atrule' ? squash(`@${node.name} ${node.params}`) : squash(node.selector);

const toObject = (container) =>
  Object.fromEntries(
    container.nodes
      .filter((node) => !isComment(node))
      .map((node) =>
        node.type === 'decl' ? [node.prop, squash(node.value)] : [blockKey(node), toObject(node)]
      )
  );

const blocks = (nodes) => Object.fromEntries(nodes.map((node) => [blockKey(node), toObject(node)]));

const keyframesIn = (container) =>
  container.nodes.filter((node) => node.type === 'atrule' && node.name === 'keyframes');

const parts = {
  '@theme': (node) => ({ values: asObject(declarationsOf(node)), css: blocks(keyframesIn(node)) }),
  '@theme inline': (node) => ({ names: asObject(declarationsOf(node)) }),
  ':root': (node) => ({ light: asObject(declarationsOf(node)) }),
  '.dark': (node) => ({ dark: asObject(declarationsOf(node)) }),
  '@layer base': (node) => ({ css: blocks([node]) }),
  '@keyframes': (node) => ({ css: blocks([node]) }),
};

const kindOf = (node) =>
  node.type === 'atrule' && node.name === 'keyframes' ? '@keyframes' : blockKey(node);
const partOf = (node) => (parts[kindOf(node)] ?? (() => ({})))(node);

const empty = { values: {}, names: {}, light: {}, dark: {}, css: {} };

const merge = (a, b) =>
  Object.fromEntries(Object.keys(empty).map((part) => [part, { ...a[part], ...b[part] }]));

const read = (cssText) =>
  postcss
    .parse(cssText)
    .nodes.filter((node) => !isComment(node))
    .map(partOf)
    .reduce(merge, empty);

const only = (fits, declarations) =>
  Object.fromEntries(Object.entries(declarations).filter(([name]) => fits(name)));

const withoutDashes = (declarations) =>
  Object.fromEntries(Object.entries(declarations).map(([name, value]) => [name.slice(2), value]));

const isColor = (name) => name.startsWith('--color-');
const isGray = (name) => name.startsWith('--color-gray-');

const hiddenFromTheCli = (value) => ` ${value}`;

const paletteOf = (values) => {
  const shadeOf = (value) => values[/^var\((--[\w-]+)\)$/.exec(value)?.at(1)] ?? value;
  return Object.fromEntries(
    Object.entries(only(isColor, values)).map(([name, value]) => [
      name,
      hiddenFromTheCli(shadeOf(value)),
    ])
  );
};

export const rolesShadcnLacks = [
  '--destructive-foreground',
  '--success',
  '--success-foreground',
  '--warning',
  '--warning-foreground',
  '--info',
  '--info-foreground',
  '--loader',
];
const isOurs = (name) => rolesShadcnLacks.includes(name);

const baseLayer = '@layer base';
const isPage = (selector) => selector === 'body';
const baseWith = (fits, css) => ({ [baseLayer]: only(fits, css[baseLayer]) });

export const tokenFields = (cssText) => {
  const { values, names, light, dark, css } = read(cssText);
  const hues = only((name) => !isGray(name), paletteOf(values));
  return {
    cssVars: {
      theme: withoutDashes({ ...names, ...hues }),
      light: withoutDashes(only(isOurs, light)),
      dark: withoutDashes(only(isOurs, dark)),
    },
    css: { ...css, ...baseWith((selector) => !isPage(selector), css) },
  };
};

export const styleFields = (cssText) => {
  const { values, light, dark, css } = read(cssText);
  const grays = only(isGray, paletteOf(values));
  const others = only((name) => !isColor(name), values);
  return {
    cssVars: { theme: withoutDashes({ ...others, ...grays }) },
    css: { ':root': light, '.dark': dark, ...baseWith(isPage, css) },
  };
};

export const chartFields = (cssText) => {
  const { light, dark } = read(cssText);
  return { cssVars: { light: withoutDashes(light), dark: withoutDashes(dark) } };
};
