'use client';

// The list of people that opens after an @ in a text editor. The focus stays in the words, so people
// go on typing while the list gets shorter.

import { Mention } from '@tiptap/extension-mention';
import { type Editor, posToDOMRect } from '@tiptap/react';
import type { SuggestionKeyDownProps, SuggestionProps } from '@tiptap/suggestion';
import { type ReactNode, useEffect, useId, useState, useSyncExternalStore } from 'react';
import type React from 'react';
import { cn } from 'cn';
import { Popover, PopoverPopup } from '@/registry/default/ui/popover';

export type MentionItem = { id: string; name: string };

type List<Item extends MentionItem> = {
  editor: Editor;
  items: Item[];
  marked: number;
  from: number;
  pick: (item: Item) => void;
};

const store = <Value,>(first: Value) => {
  const held = { value: first };
  const listeners = new Set<() => void>();

  return {
    get: () => held.value,
    set: (next: Value) => {
      held.value = next;
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
  };
};

const startsWord = (name: string, query: string) =>
  name
    .toLowerCase()
    .split(' ')
    .some((word) => word.startsWith(query.toLowerCase()));

const most = 6;

const mentionsOf = <Item extends MentionItem>(people: readonly Item[]) => {
  const list = store<List<Item> | null>(null);

  const show = ({ editor, items, range, command }: SuggestionProps<Item>) =>
    list.set({
      editor,
      items,
      marked: 0,
      from: range.from,
      pick: ({ id, name }) => command({ id, label: name } as never),
    });
  const mark = (marked: number) => {
    const current = list.get();
    if (current) list.set({ ...current, marked });
  };
  // Says true for the keys that belong to the list, so the words do not get them.
  const handleKey = ({ event }: SuggestionKeyDownProps) => {
    const current = list.get();
    if (!current || current.items.length === 0) return false;
    const { items, marked, pick } = current;
    const keys: Record<string, () => void> = {
      ArrowDown: () => mark((marked + 1) % items.length),
      ArrowUp: () => mark((marked - 1 + items.length) % items.length),
      Enter: () => pick(items[marked] as Item),
      Tab: () => pick(items[marked] as Item),
      Escape: () => list.set(null),
    };
    const run = keys[event.key];
    if (event.key === 'Escape') event.stopPropagation();
    run?.();
    return run !== undefined;
  };

  const extension = Mention.configure({
    renderText: ({ node }) => `@${node.attrs.label ?? node.attrs.id}`,
    suggestion: {
      items: ({ query }) => people.filter(({ name }) => startsWord(name, query)).slice(0, most),
      render: () => ({
        onStart: show,
        onUpdate: show,
        onKeyDown: handleKey,
        onExit: () => list.set(null),
      }),
    },
  });

  return { extension, list, mark };
};

export type Mentions<Item extends MentionItem> = ReturnType<typeof mentionsOf<Item>>;

/** The people somebody can name with an @. Give `extension` to useTextEditor, and the whole to
 *  TextEditorMentions. The list counts once, at the start. */
export const useMentions = <Item extends MentionItem>(people: readonly Item[]): Mentions<Item> => {
  const [mentions] = useState(() => mentionsOf(people));
  return mentions;
};

// The words keep the focus, so they tell screen readers which person is marked.
const useSaid = (editor: Editor | undefined, listId: string, activeId: string | undefined) =>
  useEffect(() => {
    if (!editor) return undefined;
    const words = editor.view.dom;
    const said = { 'aria-controls': listId, 'aria-activedescendant': activeId ?? '' };
    Object.entries(said).forEach(([name, value]) => words.setAttribute(name, value));
    return () => Object.keys(said).forEach((name) => words.removeAttribute(name));
  }, [editor, listId, activeId]);

export type TextEditorMentionsProps<Item extends MentionItem> = {
  mentions: Mentions<Item>;
  /** What the list holds, for screen readers. */
  label?: string;
  /** Draws one person. Without it only the name stands there. */
  children?: (person: Item) => ReactNode;
};

export function TextEditorMentions<Item extends MentionItem>({
  mentions: { list, mark },
  label = 'People',
  children = ({ name }) => name,
}: TextEditorMentionsProps<Item>): React.ReactElement {
  const id = useId();
  const open = useSyncExternalStore(list.subscribe, list.get, () => null);
  const isOpen = open !== null && open.items.length > 0;
  useSaid(isOpen ? open.editor : undefined, id, isOpen ? `${id}-${open.marked}` : undefined);

  return (
    <Popover onOpenChange={(next) => next || list.set(null)} open={isOpen}>
      {isOpen && (
        <PopoverPopup
          align="start"
          anchor={{
            getBoundingClientRect: () => posToDOMRect(open.editor.view, open.from, open.from),
          }}
          aria-label={label}
          className="min-w-52 rounded-xl before:rounded-[calc(var(--radius-xl)-1px)] **:data-[slot=popover-viewport]:p-1"
          finalFocus={false}
          initialFocus={false}
        >
          <div aria-label={label} id={id} role="listbox">
            {open.items.map((person, place) => (
              // The keys are handled in the words, which keep the focus.
              // oxlint-disable-next-line jsx-a11y/click-events-have-key-events
              <div
                aria-selected={place === open.marked}
                className={cn(
                  'flex min-h-8 cursor-default items-center gap-2.5 rounded-lg px-2 py-1 text-base sm:min-h-7 sm:text-sm',
                  place === open.marked && 'bg-accent text-accent-foreground'
                )}
                id={`${id}-${place}`}
                key={person.id}
                onClick={() => open.pick(person)}
                onMouseDown={(event) => event.preventDefault()}
                onMouseMove={() => place === open.marked || mark(place)}
                role="option"
                tabIndex={-1}
              >
                {children(person)}
              </div>
            ))}
          </div>
        </PopoverPopup>
      )}
    </Popover>
  );
}
