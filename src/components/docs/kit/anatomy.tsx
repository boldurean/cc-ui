import { CodeLines } from '@/components/docs/kit/code-block';
import { Frame, FramePanel } from '@/registry/default/ui/frame';
// The part tree of a component as it renders, one line per element, with a note on the right.
export type AnatomyPart = {
  tag: string;
  slot?: string;
  note?: string;
  children?: readonly AnatomyPart[];
};

export type AnatomyLine = { key: string; depth: number; text: string; note?: string };

const openTag = ({ tag, slot }: AnatomyPart, close: string) =>
  `<${tag}${slot ? ` data-slot="${slot}"` : ''}${close}>`;

// One line per element, opening and closing tags apart, for the page and its Markdown form.
export const anatomyLines = (part: AnatomyPart, depth = 0, path = '0'): readonly AnatomyLine[] => {
  const { tag, note, children = [] } = part;
  if (children.length === 0) return [{ key: path, depth, text: openTag(part, ' /'), note }];

  return [
    { key: `${path}-open`, depth, text: openTag(part, ''), note },
    ...children.flatMap((child, index) => anatomyLines(child, depth + 1, `${path}-${index}`)),
    { key: `${path}-close`, depth, text: `</${tag}>` },
  ];
};

// The tree is code, so it is highlighted like every other code block. Notes sit in their own
// column, one per line, at the same 20 px line height.
export const Anatomy = ({ root }: { root: AnatomyPart }) => {
  const lines = anatomyLines(root);

  return (
    <Frame className="not-prose my-6">
      <p className="flex h-9 items-center pl-2.5 font-mono text-xs leading-4 text-muted-foreground">
        Anatomy
      </p>
      <FramePanel className="overflow-hidden p-0">
        <div className="grid grid-cols-[auto_1fr] overflow-x-auto">
          <CodeLines
            code={lines.map(({ depth, text }) => `${'  '.repeat(depth)}${text}`).join('\n')}
          />
          <ul className="py-3 pr-3.5 pl-6 font-mono text-[13px] leading-5 text-muted-foreground">
            {lines.map(({ key, note }) => (
              <li key={key} className="min-h-5 whitespace-nowrap">
                {note ?? ''}
              </li>
            ))}
          </ul>
        </div>
      </FramePanel>
    </Frame>
  );
};
