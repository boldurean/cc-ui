import type { HighlightOptions } from 'fumadocs-core/highlight';
import { useShiki } from 'fumadocs-core/highlight/shiki/react';
import { Lines, type LinesProps } from '@/components/docs/kit/code-block';
import { getDocsHighlighter } from '@/components/docs/kit/highlighter';

type Transformer = NonNullable<HighlightOptions['transformers']>[number];

const linesTransformer = (highlight: readonly number[]): Transformer => ({
  code: (node) => ({ ...node, children: node.children.filter((child) => child.type !== 'text') }),
  line: (node, line) =>
    highlight.includes(line)
      ? { ...node, properties: { ...node.properties, 'data-highlighted': '' } }
      : node,
});

/** Colored code. The colors come from Shiki, which is big, so this file loads on its own. */
export const Highlighted = ({ code, lang, highlight, lineNumbers }: LinesProps) =>
  useShiki(
    getDocsHighlighter,
    code.trimEnd(),
    {
      lang,
      // GitHub's own pair (owner, 10 December 2026), the same as the markdown fences use.
      themes: { light: 'github-light', dark: 'github-dark' },
      transformers: [linesTransformer(highlight)],
      components: { pre: (props) => <Lines {...props} lineNumbers={lineNumbers} /> },
    },
    [code, lang, highlight.join(','), lineNumbers]
  );
