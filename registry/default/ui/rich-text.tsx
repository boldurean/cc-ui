// Draws a stored text without an editor, so a page with fifty comments stays light. The editor takes
// the same look, and the words keep their place when people start to edit.

import { createElement, Fragment, type ReactNode } from 'react';
import type React from 'react';
import { cn } from 'cn';
import { type RichTextMark, type RichTextNode, toHref } from '@/registry/default/lib/rich-text';

export const richTextClassName = cn(
  // 16 px on a phone: below that an iPhone zooms in when people start to write.
  'wrap-break-word text-base text-foreground leading-6 sm:text-sm sm:leading-[22px] [&>*+*]:mt-2.5',
  '[&_h2]:font-semibold [&_h2]:text-lg [&_h2]:leading-[26px] [&_h3]:font-semibold [&_h3]:text-base [&_h3]:leading-6 [&>:is(h2,h3)+*]:mt-1.5 [&>*+:is(h2,h3)]:mt-4',
  '[&_:is(ul,ol)]:ps-5 [&_ol]:list-decimal [&_ul]:list-disc [&_li+li]:mt-1 [&_li_:is(ul,ol)]:mt-1 [&_li]:marker:text-muted-foreground [&_li]:marker:tabular-nums',
  '[&_blockquote]:border-s-2 [&_blockquote]:ps-3 [&_blockquote]:text-muted-foreground',
  '[&_code]:rounded-sm [&_code]:bg-muted [&_code]:px-1 [&_code]:py-px [&_code]:font-mono [&_code]:text-[.8125rem] [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-muted [&_pre]:px-3 [&_pre]:py-2.5 [&_pre_code]:bg-transparent [&_pre_code]:p-0',
  '[&_a]:text-primary [&_a]:underline [&_a]:decoration-primary/40 [&_a]:underline-offset-4 [&_a]:hover:decoration-primary',
  '[&_[data-type=mention]]:font-medium [&_[data-type=mention]]:text-primary',
  // The boxes of a list of things to do look like our Checkbox.
  '[&_ul[data-type=taskList]]:list-none [&_ul[data-type=taskList]]:ps-0 [&_ul[data-type=taskList]>li]:flex [&_ul[data-type=taskList]>li]:gap-2.5 [&_ul[data-type=taskList]>li+li]:mt-2 [&_ul[data-type=taskList]>li>div]:min-w-0 [&_ul[data-type=taskList]>li>div]:flex-1 [&_ul[data-type=taskList]>li>label]:flex [&_ul[data-type=taskList]>li>label]:h-6 sm:[&_ul[data-type=taskList]>li>label]:h-[22px] [&_ul[data-type=taskList]>li>label]:items-center',
  '[&_ul[data-type=taskList]_li[data-checked=true]>div]:text-muted-foreground [&_ul[data-type=taskList]_li[data-checked=true]>div]:line-through',
  '[&_input[type=checkbox]]:grid [&_input[type=checkbox]]:size-4 [&_input[type=checkbox]]:shrink-0 [&_input[type=checkbox]]:appearance-none [&_input[type=checkbox]]:place-items-center [&_input[type=checkbox]]:rounded-sm [&_input[type=checkbox]]:border [&_input[type=checkbox]]:border-input [&_input[type=checkbox]]:bg-background [&_input[type=checkbox]]:shadow-xs/5 [&_input[type=checkbox]]:outline-none dark:[&_input[type=checkbox]:not(:checked)]:bg-input/32',
  '[&_input[type=checkbox]:checked]:border-primary [&_input[type=checkbox]:checked]:bg-primary [&_input[type=checkbox]:focus-visible]:ring-2 [&_input[type=checkbox]:focus-visible]:ring-ring [&_input[type=checkbox]:focus-visible]:ring-offset-1 [&_input[type=checkbox]:focus-visible]:ring-offset-background',
  "[&_input[type=checkbox]]:before:size-2.5 [&_input[type=checkbox]]:before:scale-0 [&_input[type=checkbox]]:before:bg-primary-foreground [&_input[type=checkbox]]:before:content-[''] [&_input[type=checkbox]]:before:[clip-path:polygon(12%_50%,0_63%,40%_100%,100%_18%,87%_7%,39%_74%)] [&_input[type=checkbox]:checked]:before:scale-100"
);

const markTags: Record<string, string> = {
  bold: 'strong',
  italic: 'em',
  strike: 's',
  underline: 'u',
  code: 'code',
};

const withMark = (words: ReactNode, { type, attrs }: RichTextMark): ReactNode => {
  if (type !== 'link') return markTags[type] ? createElement(markTags[type], null, words) : words;
  const href = toHref(attrs?.href);
  return href === null ? words : createElement('a', { href, rel: 'noopener nofollow' }, words);
};

const TaskItem = ({ checked, children }: { checked: boolean; children?: ReactNode }) => (
  <li data-checked={checked}>
    <label>
      <input checked={checked} disabled type="checkbox" />
      <span className="sr-only">{checked ? 'Done' : 'Not done'}</span>
    </label>
    <div>{children}</div>
  </li>
);

type Draw = (node: RichTextNode, inside: ReactNode[]) => ReactNode;

const tag =
  (name: string, props: object | null = null): Draw =>
  (_, inside) =>
    createElement(name, props, ...inside);

// One row per kind of node. A kind that is not here shows only what is inside.
const kinds: Record<string, Draw> = {
  paragraph: tag('p'),
  heading: ({ attrs }, inside) => createElement(attrs?.level === 3 ? 'h3' : 'h2', null, ...inside),
  bulletList: tag('ul'),
  orderedList: ({ attrs }, inside) =>
    createElement('ol', { start: Number(attrs?.start ?? 1) }, ...inside),
  listItem: tag('li'),
  taskList: tag('ul', { 'data-type': 'taskList' }),
  taskItem: ({ attrs }, inside) =>
    createElement(TaskItem, { checked: attrs?.checked === true }, ...inside),
  blockquote: tag('blockquote'),
  codeBlock: (_, inside) => createElement('pre', null, createElement('code', null, ...inside)),
  hardBreak: tag('br'),
  mention: ({ attrs }) => (
    <span data-type="mention">@{String(attrs?.label ?? attrs?.id ?? '')}</span>
  ),
};

// The parts go in as arguments and not as a list, because they have no ids to use as keys.
const draw = (node: RichTextNode): ReactNode => {
  const { type = '', text, marks = [], content = [] } = node;
  if (text !== undefined) return marks.reduce(withMark, text);
  const inside = content.map(draw);
  return kinds[type]?.(node, inside) ?? createElement(Fragment, null, ...inside);
};

export type RichTextProps = Omit<React.ComponentProps<'div'>, 'children' | 'content'> & {
  /** The stored text, as `editor.getJSON()` gives it back. */
  content: RichTextNode;
};

export function RichText({ content, className, ...props }: RichTextProps): React.ReactElement {
  return (
    <div className={cn(richTextClassName, className)} data-slot="rich-text" {...props}>
      {draw(content)}
    </div>
  );
}
