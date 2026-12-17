'use client';

// Tiptap holds the text and the caret, our own parts draw. The tools stand above the words in the gray
// frame, as they do on a Data table (owner, 17 December 2026, round 1 · A).

import { TaskItem, TaskList } from '@tiptap/extension-list';
import { Placeholder, Selection } from '@tiptap/extensions';
import {
  type ChainedCommands,
  type Editor,
  EditorContent,
  type Extensions,
  posToDOMRect,
  useEditor,
  type UseEditorOptions,
} from '@tiptap/react';
import { StarterKit } from '@tiptap/starter-kit';
import {
  BoldIcon,
  ChevronDownIcon,
  CodeIcon,
  EllipsisIcon,
  ItalicIcon,
  LinkIcon,
  ListChecksIcon,
  ListIcon,
  ListOrderedIcon,
  type LucideIcon,
  Redo2Icon,
  StrikethroughIcon,
  TextQuoteIcon,
  Undo2Icon,
} from 'lucide-react';
import {
  createContext,
  type FormEvent,
  type ReactNode,
  use,
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react';
import type React from 'react';
import { cn } from 'cn';
import { isEmptyText, type RichTextNode, toHref, wordsOf } from '@/registry/default/lib/rich-text';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameFooter, FramePanel } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { Kbd } from '@/registry/default/ui/kbd';
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@/registry/default/ui/menu';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import { RichText, richTextClassName } from '@/registry/default/ui/rich-text';
import { Toggle } from '@/registry/default/ui/toggle';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/registry/default/ui/toolbar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const nothing: RichTextNode = { type: 'doc', content: [{ type: 'paragraph' }] };

const wordsClassName = 'min-h-(--words-height,--spacing(28)) px-4 py-3.5 outline-none';

export type TextEditorOptions = Omit<UseEditorOptions, 'content' | 'extensions'> & {
  /** What people write here, such as Answer. Screen readers say it first. */
  label: string;
  placeholder?: string;
  /** The text it starts with, as JSON. */
  content?: RichTextNode;
  /** More of Tiptap, such as mentions. */
  extensions?: Extensions;
};

type LinkCheck = { defaultValidate: (url: string) => boolean };

// A text from a server or the clipboard brings its own links, and the editor draws their address as it
// came. So the check of Tiptap, which looks at just that, has to agree with ours.
export const linkOptions = {
  defaultProtocol: 'https',
  isAllowedUri: (url: string, { defaultValidate }: LinkCheck) =>
    defaultValidate(url) && toHref(url) !== null,
  openOnClick: false,
};

const settingsOf = ({ label, placeholder, extensions }: TextEditorOptions): UseEditorOptions => ({
  editorProps: {
    attributes: {
      'aria-label': label,
      'aria-multiline': 'true',
      class: cn(richTextClassName, wordsClassName),
      role: 'textbox',
    },
  },
  extensions: [
    StarterKit.configure({
      heading: { levels: [2, 3] },
      horizontalRule: false,
      link: linkOptions,
      trailingNode: false,
      underline: false,
    }),
    TaskList,
    TaskItem.configure({
      a11y: { checkboxLabel: ({ textContent }) => textContent || 'Thing to do' },
      nested: true,
    }),
    Placeholder.configure({ placeholder: placeholder ?? '' }),
    Selection,
    ...(extensions ?? []),
  ],
  // The server cannot draw an editor. Until the browser has one, TextEditorWords draws the text.
  immediatelyRender: false,
});

export type TextEditorState = {
  /** The Tiptap editor. Null on the server and for a moment after it. */
  editor: Editor | null;
  content: RichTextNode;
  placeholder: string;
};

/** Holds a text while people write it. Label, placeholder, content and extensions count once, at the
 *  start. The other options are those of Tiptap. */
export const useTextEditor = (options: TextEditorOptions): TextEditorState => {
  const { label: _label, placeholder = '', content, extensions: _extensions, ...rest } = options;
  const [settings] = useState(() => settingsOf(options));
  const [start] = useState(content ?? nothing);
  const editor = useEditor({ ...rest, ...settings, content: start });
  const { editable = true } = rest;

  // Tiptap reads this option only once. The empty step after it tells the tools, and it is no change
  // of the text.
  useEffect(() => {
    if (!editor || editor.isEditable === editable) return;
    editor.setEditable(editable, false);
    editor.view.dispatch(editor.state.tr);
  }, [editor, editable]);

  return { editor, content: start, placeholder };
};

type Fact = string | number | boolean;

/** One fact about the editor, always fresh. The hook of Tiptap for this keeps its first answer, from
 *  before there was an editor, until people type. */
const useLive = <Value extends Fact>(
  editor: Editor | null,
  read: (editor: Editor | null) => Value
): Value => {
  const subscribe = useCallback(
    (listener: () => void) => {
      editor?.on('transaction', listener).on('update', listener);
      return () => void editor?.off('transaction', listener).off('update', listener);
    },
    [editor]
  );
  return useSyncExternalStore(
    subscribe,
    () => read(editor),
    () => read(null)
  );
};

/** How long the text is now, and whether there is any. For a limit, or a Send button. */
export const useWritten = ({ editor, content }: TextEditorState) => {
  const words = useLive(editor, (current) =>
    current === null ? wordsOf(content) : current.getText({ blockSeparator: '\n' })
  );
  return { isEmpty: words.trim() === '', length: words.length };
};

const TextEditorContext = createContext<TextEditorState | null>(null);

const useText = (): TextEditorState => {
  const state = use(TextEditorContext);
  if (state === null) throw new Error('The parts of a text editor stand inside TextEditor.');
  return state;
};

export type TextEditorProps = React.ComponentProps<'div'> & {
  /** What useTextEditor gives back. */
  state: TextEditorState;
};

export function TextEditor({ state, className, ...props }: TextEditorProps): React.ReactElement {
  return (
    <TextEditorContext value={state}>
      <Frame className={cn('@container w-full', className)} {...props} />
    </TextEditorContext>
  );
}

/** The bar above the words. The arrow keys go through it, and Escape goes back to the words. */
export function TextEditorTools({
  className,
  ...props
}: React.ComponentProps<typeof Toolbar>): React.ReactElement {
  const { editor } = useText();
  // Not from a menu or the field for a link: those close themselves. It comes first, before the
  // tooltip of the tool and before a dialog around the editor, which would both take this Escape.
  const goBack = (event: React.KeyboardEvent) => {
    if (event.key !== 'Escape' || !event.currentTarget.contains(event.target as Node)) return;
    event.nativeEvent.stopImmediatePropagation();
    editor?.commands.focus();
  };

  return (
    <TooltipProvider>
      <Toolbar
        aria-label="Look of the text"
        className={cn(
          'min-h-11 items-center gap-0.5 border-0 bg-transparent p-1 pb-2',
          className as string
        )}
        onKeyDownCapture={goBack}
        {...props}
      />
    </TooltipProvider>
  );
}

export function TextEditorLine({
  className,
  ...props
}: React.ComponentProps<typeof ToolbarSeparator>): React.ReactElement {
  return <ToolbarSeparator className={cn('mx-1 h-4', className as string)} {...props} />;
}

type Tool = {
  name: string;
  Icon: LucideIcon;
  run: (chain: ChainedCommands) => ChainedCommands;
  /** The letter people press with ⌘ or Ctrl. */
  letter?: string;
  /** The node or the mark that the caret is in while the tool is pressed. */
  node?: string;
  /** For a tool that does something once, and not always has something to do. */
  can?: (editor: Editor) => boolean;
};

const tools = {
  bold: {
    name: 'Bold',
    Icon: BoldIcon,
    letter: 'B',
    node: 'bold',
    run: (chain) => chain.toggleBold(),
  },
  italic: {
    name: 'Italic',
    Icon: ItalicIcon,
    letter: 'I',
    node: 'italic',
    run: (chain) => chain.toggleItalic(),
  },
  strike: {
    name: 'Crossed out',
    Icon: StrikethroughIcon,
    node: 'strike',
    run: (chain) => chain.toggleStrike(),
  },
  code: {
    name: 'Code',
    Icon: CodeIcon,
    letter: 'E',
    node: 'code',
    run: (chain) => chain.toggleCode(),
  },
  list: {
    name: 'List',
    Icon: ListIcon,
    node: 'bulletList',
    run: (chain) => chain.toggleBulletList(),
  },
  numbers: {
    name: 'Numbered list',
    Icon: ListOrderedIcon,
    node: 'orderedList',
    run: (chain) => chain.toggleOrderedList(),
  },
  tasks: {
    name: 'Things to do',
    Icon: ListChecksIcon,
    node: 'taskList',
    run: (chain) => chain.toggleTaskList(),
  },
  quote: {
    name: 'Quote',
    Icon: TextQuoteIcon,
    node: 'blockquote',
    run: (chain) => chain.toggleBlockquote(),
  },
  undo: {
    name: 'Undo',
    Icon: Undo2Icon,
    letter: 'Z',
    can: (editor) => editor.can().undo(),
    run: (chain) => chain.undo(),
  },
  redo: {
    name: 'Redo',
    Icon: Redo2Icon,
    can: (editor) => editor.can().redo(),
    run: (chain) => chain.redo(),
  },
} satisfies Record<string, Tool>;

export type TextEditorToolName = keyof typeof tools;

const toolOf = (name: TextEditorToolName): Tool => tools[name];

const isApple = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

// The popup is drawn only in the browser, once people point at the tool, so it may ask the device.
const Hint = ({ name, letter }: Pick<Tool, 'name' | 'letter'>) => (
  <span className="flex items-center gap-2">
    {name}
    {letter !== undefined && (
      <Kbd className="-me-1">{isApple() ? `⌘${letter}` : `Ctrl ${letter}`}</Kbd>
    )}
  </span>
);

const isLocked = (editor: Editor | null) => editor?.isEditable !== true;

const useTool = (name: TextEditorToolName) => {
  const { editor } = useText();
  const tool = toolOf(name);
  const isOn = useLive(
    editor,
    (current) => tool.node !== undefined && current?.isActive(tool.node) === true
  );
  const isOff = useLive(
    editor,
    (current) => isLocked(current) || (current !== null && tool.can?.(current) === false)
  );

  return { editor, tool, isOn, isOff };
};

// A press with the mouse keeps the caret in the words. A press with a key leaves the focus in the bar,
// so people can go on to the next tool.
const keepCaret = (event: React.MouseEvent) => event.preventDefault();

type ToolButtonProps = Omit<React.ComponentProps<typeof ToolbarButton>, 'children'> & {
  name: string;
  letter?: string;
  children: ReactNode;
};

const ToolButton = ({ name, letter, children, ...props }: ToolButtonProps) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <ToolbarButton
          aria-keyshortcuts={letter && `Meta+${letter} Control+${letter}`}
          aria-label={name}
          onMouseDown={keepCaret}
          {...props}
        >
          {children}
        </ToolbarButton>
      }
    />
    <TooltipPopup sideOffset={8}>
      <Hint letter={letter} name={name} />
    </TooltipPopup>
  </Tooltip>
);

export type TextEditorToolProps = { tool: TextEditorToolName; className?: string };

export function TextEditorTool({ tool: name, className }: TextEditorToolProps): React.ReactElement {
  const { editor, tool, isOn, isOff } = useTool(name);
  const press = (event: React.MouseEvent) => {
    if (!editor) return;
    const chain = editor.chain();
    tool.run(event.detail === 0 ? chain : chain.focus()).run();
  };

  return (
    <ToolButton
      className={className}
      disabled={isOff}
      letter={tool.letter}
      name={tool.name}
      onClick={press}
      render={
        tool.node === undefined ? (
          <Button size="icon-sm" variant="ghost" />
        ) : (
          <Toggle pressed={isOn} size="sm" />
        )
      }
    >
      <tool.Icon aria-hidden="true" />
    </ToolButton>
  );
}

// Where the focus goes when a menu or the field for a link closes.
const wordsOfEditor = (editor: Editor | null) => () => editor?.view.dom;

const MoreItem = ({ tool: name }: { tool: TextEditorToolName }) => {
  const { editor, tool, isOff } = useTool(name);
  return (
    <MenuItem disabled={isOff} onClick={() => editor && tool.run(editor.chain().focus()).run()}>
      <tool.Icon aria-hidden="true" />
      {tool.name}
    </MenuItem>
  );
};

export type TextEditorMoreProps = { tools: readonly TextEditorToolName[]; className?: string };

/** The tools that find no room. On a phone the bar keeps the ones people use most. */
export function TextEditorMore({
  tools: names,
  className,
}: TextEditorMoreProps): React.ReactElement {
  const { editor } = useText();

  return (
    <Menu>
      <MenuTrigger
        render={
          <ToolbarButton
            aria-label="More tools"
            className={className}
            render={<Button size="icon-sm" variant="ghost" />}
          />
        }
      >
        <EllipsisIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end" finalFocus={wordsOfEditor(editor)}>
        {names.map((name) => (
          <MoreItem key={name} tool={name} />
        ))}
      </MenuPopup>
    </Menu>
  );
}

const kinds = [
  { value: 'text', name: 'Text', className: '' },
  { value: 'heading', name: 'Heading', className: 'font-semibold text-base', level: 2 },
  { value: 'subheading', name: 'Subheading', className: 'font-semibold', level: 3 },
] as const;

type Kind = (typeof kinds)[number]['value'];

const kindAt = (editor: Editor | null): Kind =>
  kinds.find((kind) => 'level' in kind && editor?.isActive('heading', { level: kind.level }))
    ?.value ?? 'text';

/** Turns a line into a heading, and back. */
export function TextEditorKind({ className }: { className?: string }): React.ReactElement {
  const { editor } = useText();
  const current = useLive(editor, kindAt);
  const isOff = useLive(editor, isLocked);
  const change = (next: Kind) => {
    const kind = kinds.find(({ value }) => value === next);
    const chain = editor?.chain().focus();
    (kind && 'level' in kind
      ? chain?.setHeading({ level: kind.level })
      : chain?.setParagraph()
    )?.run();
  };

  return (
    <Menu>
      <MenuTrigger
        render={
          <ToolbarButton
            aria-label="Kind of line"
            className={className}
            disabled={isOff}
            render={<Button size="sm" variant="ghost" />}
          />
        }
      >
        {kinds.find(({ value }) => value === current)?.name}
        <ChevronDownIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="start" className="min-w-40" finalFocus={wordsOfEditor(editor)}>
        <MenuRadioGroup onValueChange={change} value={current}>
          {kinds.map(({ value, name, className: look }) => (
            <MenuRadioItem className={look} closeOnClick key={value} value={value}>
              {name}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuPopup>
    </Menu>
  );
}

const setLink = (editor: Editor, typed: string, href: string) => {
  const isNew = editor.state.selection.empty && !editor.isActive('link');
  const chain = editor.chain().focus();
  if (!isNew) return chain.extendMarkRange('link').setLink({ href }).run();
  const marks = [{ type: 'link', attrs: { href } }];
  return chain
    .insertContent([
      { type: 'text', text: typed, marks },
      { type: 'text', text: ' ' },
    ])
    .run();
};

const LinkForm = ({ editor, onDone }: { editor: Editor; onDone: () => void }) => {
  const [first] = useState(() => String(editor.getAttributes('link').href ?? ''));
  const [typed, setTyped] = useState(first);
  const [isWrong, setIsWrong] = useState(false);

  const save = (event: FormEvent) => {
    event.preventDefault();
    // The popup belongs to the form around the editor, and that one must not go out now.
    event.stopPropagation();
    const href = toHref(typed);
    if (href === null) return setIsWrong(true);
    setLink(editor, typed.trim(), href);
    onDone();
  };
  const remove = () => {
    editor.chain().focus().extendMarkRange('link').unsetLink().run();
    onDone();
  };

  return (
    <form className="flex flex-col gap-1.5" noValidate onSubmit={save}>
      <div className="flex items-center gap-1">
        <Input
          aria-describedby={isWrong ? 'link-problem' : undefined}
          aria-invalid={isWrong || undefined}
          aria-label="Address of the link"
          className="w-56"
          inputMode="url"
          onValueChange={(next) => {
            setTyped(next);
            setIsWrong(false);
          }}
          placeholder="example.com"
          value={typed}
        />
        <Button type="submit" variant="ghost">
          Save
        </Button>
        {first !== '' && (
          <Button onClick={remove} variant="ghost">
            Remove
          </Button>
        )}
      </div>
      {isWrong && (
        <p
          className="px-1 pb-0.5 text-destructive-foreground text-xs"
          id="link-problem"
          role="alert"
        >
          This is no web address
        </p>
      )}
    </form>
  );
};

const placeOfCaret = (editor: Editor) => {
  const { from, to } = editor.state.selection;
  return posToDOMRect(editor.view, from, to);
};

/** Puts a link on the picked words. Its field opens right below them. */
export function TextEditorLink({ className }: { className?: string }): React.ReactElement {
  const { editor } = useText();
  const [isOpen, setIsOpen] = useState(false);
  const isOn = useLive(editor, (current) => current?.isActive('link') === true);
  const isOff = useLive(editor, isLocked);

  return (
    <Popover onOpenChange={setIsOpen} open={isOpen}>
      <PopoverTrigger
        render={
          <ToolbarButton
            aria-label="Link"
            className={className}
            disabled={isOff}
            onMouseDown={keepCaret}
            render={<Toggle pressed={isOn || isOpen} size="sm" />}
          />
        }
      >
        <LinkIcon aria-hidden="true" />
      </PopoverTrigger>
      {editor && (
        <PopoverPopup
          align="start"
          anchor={{ getBoundingClientRect: () => placeOfCaret(editor) }}
          aria-label="Link"
          className="rounded-xl before:rounded-[calc(var(--radius-xl)-1px)] **:data-[slot=popover-viewport]:p-1.5"
          finalFocus={wordsOfEditor(editor)}
        >
          <LinkForm editor={editor} onDone={() => setIsOpen(false)} />
        </PopoverPopup>
      )}
    </Popover>
  );
}

const Waiting = ({ content, placeholder }: Omit<TextEditorState, 'editor'>) =>
  isEmptyText(content) ? (
    <p className={cn(richTextClassName, wordsClassName, 'text-muted-foreground/72')}>
      {placeholder}
    </p>
  ) : (
    <RichText className={wordsClassName} content={content} />
  );

// Tab moves an item of a list, so there is a second way to the bar, the one other editors have too.
const goToTools = (event: React.KeyboardEvent) => {
  if (event.key !== 'F10' || !event.altKey) return;
  event.preventDefault();
  event.currentTarget
    .closest('[data-slot=frame]')
    ?.querySelector<HTMLElement>('[role=toolbar] [tabindex="0"]')
    ?.focus();
};

/** The sheet people write on. `--words-height` sets its least height. */
export function TextEditorWords({
  className,
  ...props
}: Omit<React.ComponentProps<'div'>, 'children'>): React.ReactElement {
  const { editor, content, placeholder } = useText();

  return (
    <FramePanel
      className={cn(
        'p-0 ring-ring/24 transition-shadow has-[.tiptap:focus-visible]:border-ring has-[.tiptap:focus-visible]:ring-[3px]',
        '[&_.is-editor-empty]:before:pointer-events-none [&_.is-editor-empty]:before:float-start [&_.is-editor-empty]:before:h-0 [&_.is-editor-empty]:before:text-muted-foreground/72 [&_.is-editor-empty]:before:content-[attr(data-placeholder)]',
        // Words stay marked while the field for their link has the focus.
        '[&_.selection]:bg-ring/24',
        className
      )}
      onKeyDown={goToTools}
      {...props}
    >
      {editor ? (
        <EditorContent editor={editor} />
      ) : (
        <Waiting content={content} placeholder={placeholder} />
      )}
    </FramePanel>
  );
}

export function TextEditorFooter({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <FrameFooter
      className={cn('flex min-h-11 flex-wrap items-center gap-2 ps-4 pe-1 pt-2 pb-1', className)}
      data-slot="text-editor-footer"
      {...props}
    />
  );
}

const limitWords = (left: number) => {
  const count = Math.abs(left);
  const characters = count === 1 ? 'character' : 'characters';
  return left < 0 ? `${count} ${characters} too many` : `${count} ${characters} left`;
};

export type TextEditorLimitProps = Omit<React.ComponentProps<'p'>, 'children'> & {
  /** How many characters fit. Nothing is cut off: people see how much is too much. */
  max: number;
  /** Your own words, for another language. Below zero it is too long. */
  children?: (left: number) => ReactNode;
};

export function TextEditorLimit({
  max,
  children = limitWords,
  className,
  ...props
}: TextEditorLimitProps): React.ReactElement {
  const left = max - useWritten(useText()).length;

  return (
    <p
      aria-live={left < 20 ? 'polite' : 'off'}
      className={cn(
        'flex-1 text-sm tabular-nums',
        left < 0 ? 'font-medium text-destructive-foreground' : 'text-muted-foreground',
        className
      )}
      data-slot="text-editor-limit"
      {...props}
    >
      {children(left)}
    </p>
  );
}
