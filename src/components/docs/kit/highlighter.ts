import { createShikiHighlighter } from 'fumadocs-core/highlight/shiki';
import { createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

export const docsHighlighter = createShikiHighlighter(
  () =>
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
  { themes: { light: 'github-light', dark: 'github-dark' } }
);

export const highlighterReady = docsHighlighter.loadLanguage(
  'tsx',
  'typescript',
  'bash',
  'css',
  'html',
  'json'
);
