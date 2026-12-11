import { createShikiFactory } from 'fumadocs-core/highlight/shiki';
import { createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

// Only the languages the docs show, in GitHub's light and dark themes. The full Shiki bundle
// carries about 300 grammars and a WASM engine, which made the Worker too big to deploy.
export const docsHighlighter = createShikiFactory({
  init: () =>
    createHighlighterCore({
      langs: [
        import('shiki/dist/langs/tsx.mjs'),
        import('shiki/dist/langs/typescript.mjs'),
        import('shiki/dist/langs/bash.mjs'),
        import('shiki/dist/langs/css.mjs'),
        import('shiki/dist/langs/html.mjs'),
        import('shiki/dist/langs/json.mjs'),
      ],
      themes: [
        import('shiki/dist/themes/github-light.mjs'),
        import('shiki/dist/themes/github-dark.mjs'),
      ],
      engine: createJavaScriptRegexEngine(),
    }),
});

export const getDocsHighlighter = () => docsHighlighter.getOrInit();
