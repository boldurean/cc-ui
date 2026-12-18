// The introduction names how many components and scenes there are. The registry build counts them, so
// the line is never old. Pure text in, text out: build-changelog.js reads and writes.

const thousands = (count) => count.toLocaleString('en-US');

/** How many components have scenes, and how many scenes there are in all. */
export const countsOf = (scenePages) => ({
  components: scenePages.length,
  scenes: scenePages.reduce((sum, mdx) => sum + (mdx.match(/<Scene /g) ?? []).length, 0),
});

export const withCounts = (mdx, { components, scenes }) =>
  mdx
    .replace(/[\d,]+(?= React components)/, thousands(components))
    .replace(/[\d,]+(?= in all)/, thousands(scenes));
