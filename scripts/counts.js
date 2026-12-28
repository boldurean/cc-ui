const thousands = (count) => count.toLocaleString('en-US');

export const countsOf = (scenePages) => ({
  components: scenePages.length,
  scenes: scenePages.reduce((sum, mdx) => sum + (mdx.match(/<Scene /g) ?? []).length, 0),
});

export const withCounts = (mdx, { components, scenes }) =>
  mdx
    .replace(/[\d,]+(?= React components)/, thousands(components))
    .replace(/[\d,]+(?= in all)/, thousands(scenes));
