// Turns the theme stylesheet into the cssVars and css fields of a shadcn registry item. Then
// `shadcn add` writes the theme into the app's own CSS file, over shadcn's default colors, and
// nobody has to import a theme file by hand. cc.css stays the one source: the docs site loads it
// as a file, the registry ships it as data.
//
// Two rules keep the written file clean (shadcn 4.24, checked in a fresh Vite app):
// - Variables go to :root and .dark through the css field. shadcn then replaces its own values in
//   place. Through cssVars.light it would also add a mapping line per variable to @theme inline,
//   and a self-referencing one for values such as var(--foreground).
// - Palette colors go to :root as well. For each @theme value that looks like a color, shadcn adds
//   a doubled --color-color-* line. Components use the role utilities, never the palette ones.
import postcss from 'postcss';

const squash = (text) => text.replace(/\s+/g, ' ').trim();

// shadcn's own test for a color value.
const looksLikeColor = (value) => /^(#|rgb|hsl|oklch)/.test(value) || value.includes('--color-');

const declarationsOf = (container) => container.nodes.filter((node) => node.type === 'decl');
const asObject = (declarations) =>
  Object.fromEntries(declarations.map((node) => [node.prop, squash(node.value)]));
const unprefixed = (declarations) =>
  Object.fromEntries(declarations.map((node) => [node.prop.slice(2), squash(node.value)]));

const blockKey = (node) =>
  node.type === 'atrule' ? squash(`@${node.name} ${node.params}`) : squash(node.selector);

// A block as shadcn's css field spells it: selectors and at-rules as keys, declarations as values.
const toObject = (container) =>
  Object.fromEntries(
    container.nodes
      .filter((node) => node.type !== 'comment')
      .map((node) =>
        node.type === 'decl' ? [node.prop, squash(node.value)] : [blockKey(node), toObject(node)]
      )
  );

const blocks = (nodes) => Object.fromEntries(nodes.map((node) => [blockKey(node), toObject(node)]));

const keyframesIn = (container) =>
  container.nodes.filter((node) => node.type === 'atrule' && node.name === 'keyframes');

const themePart = (node) => {
  const declarations = declarationsOf(node);
  const isColor = (declaration) => looksLikeColor(squash(declaration.value));
  return {
    theme: unprefixed(declarations.filter((declaration) => !isColor(declaration))),
    root: asObject(declarations.filter(isColor)),
    css: blocks(keyframesIn(node)),
  };
};

// What each top-level block of cc.css becomes. Blocks not named here, such as the dark
// @custom-variant, are left out: shadcn's own CSS file already declares them.
const parts = {
  '@theme': themePart,
  ':root': (node) => ({ root: asObject(declarationsOf(node)) }),
  '.dark': (node) => ({ dark: asObject(declarationsOf(node)) }),
  '@layer': (node) => ({ css: blocks([node]) }),
  '@keyframes': (node) => ({ css: blocks([node]) }),
};

const kindOf = (node) => (node.type === 'rule' ? node.selector : `@${node.name}`);
const partOf = (node) => (parts[kindOf(node)] ?? (() => ({})))(node);

const empty = { theme: {}, root: {}, dark: {}, css: {} };

const merge = (a, b) => ({
  theme: { ...a.theme, ...b.theme },
  root: { ...a.root, ...b.root },
  dark: { ...a.dark, ...b.dark },
  css: { ...a.css, ...b.css },
});

export const themeFields = (cssText) => {
  const { theme, root, dark, css } = postcss.parse(cssText).nodes.map(partOf).reduce(merge, empty);
  return { cssVars: { theme }, css: { ':root': root, '.dark': dark, ...css } };
};
