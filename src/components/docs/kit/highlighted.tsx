import type { ShikiHighlighterOptions } from 'fumadocs-core/highlight/shiki';
import { toJsx } from 'fumadocs-core/utils/hast-to-jsx';
import { use } from 'react';
import { Lines, type LinesProps } from '@/components/docs/kit/code-block';
import { docsHighlighter, highlighterReady } from '@/components/docs/kit/highlighter';

type Transformer = NonNullable<ShikiHighlighterOptions['transformers']>[number];

const linesTransformer = (highlight: readonly number[]): Transformer => ({
  code: (node) => ({ ...node, children: node.children.filter((child) => child.type !== 'text') }),
  line: (node, line) =>
    highlight.includes(line)
      ? { ...node, properties: { ...node.properties, 'data-highlighted': '' } }
      : node,
});

/** Colored code. The colors come from Shiki, which is big, so this file loads on its own. */
export const Highlighted = ({ code, lang, highlight, lineNumbers }: LinesProps) => {
  use(highlighterReady);

  const tree = docsHighlighter
    .override({ transformers: [linesTransformer(highlight)] })
    .codeToHast(code.trimEnd(), { lang });

  return toJsx(tree, {
    components: { pre: (props) => <Lines {...props} lineNumbers={lineNumbers} /> },
  });
};
