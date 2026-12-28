import postcss from 'postcss';

const squash = (text) => text.replace(/\s+/g, ' ').trim();

const looksLikeColor = (value) => /^(#|rgb|hsl|oklch)/.test(value) || value.includes('--color-');

const declarationsOf = (container) => container.nodes.filter((node) => node.type === 'decl');
const asObject = (declarations) =>
  Object.fromEntries(declarations.map((node) => [node.prop, squash(node.value)]));
const unprefixed = (declarations) =>
  Object.fromEntries(declarations.map((node) => [node.prop.slice(2), squash(node.value)]));

const blockKey = (node) =>
  node.type === 'atrule' ? squash(`@${node.name} ${node.params}`) : squash(node.selector);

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
