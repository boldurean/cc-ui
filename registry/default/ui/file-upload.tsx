'use client';

import { Field as FieldPrimitive } from '@base-ui/react/field';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cn } from 'cn';
import { XIcon } from 'lucide-react';
import type React from 'react';
import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import {
  type FileKind,
  fileKind,
  type FileRules,
  hasFiles,
  readDrop,
  type RefusedFile,
  sortFiles,
} from '@/registry/default/lib/files';
import { Button } from '@/registry/default/ui/button';
import { Progress } from '@/registry/default/ui/progress';

type Camera = 'user' | 'environment';

type FileUploadContextValue = {
  /** Goes up by one each time files are taken. */
  added: number;
  disabled: boolean;
  folder: boolean;
  hintId: string;
  /** Opens the file picker of the system, or the camera on a phone. */
  open: (capture?: Camera) => void;
  /** Checks files that came another way, such as pasted ones, and hands them on. */
  take: (files: readonly File[], folders?: readonly File[]) => void;
};

const FileUploadContext = createContext<FileUploadContextValue | null>(null);

export const useFileUpload = (): FileUploadContextValue => {
  const context = useContext(FileUploadContext);
  if (context === null) throw new Error('useFileUpload works only inside <FileUpload>.');
  return context;
};

const count = (files: number) => (files === 1 ? '1 file' : `${files} files`);

const inWords = (files: readonly File[], refused: readonly RefusedFile[]) =>
  [
    files.length > 0 && `${count(files.length)} added.`,
    refused.length > 0 && `${count(refused.length)} did not fit.`,
  ]
    .filter(Boolean)
    .join(' ');

// A file let go next to the area would open in the browser, and the page with all its input is gone.
const keepPage = (event: DragEvent) => {
  if (event.defaultPrevented || !hasFiles(event.dataTransfer)) return;
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'none';
};

const useKeptPage = () =>
  useEffect(() => {
    window.addEventListener('dragover', keepPage);
    window.addEventListener('drop', keepPage);
    return () => {
      window.removeEventListener('dragover', keepPage);
      window.removeEventListener('drop', keepPage);
    };
  }, []);

export type FileUploadProps = React.ComponentProps<'div'> &
  FileRules & {
    disabled?: boolean;
    /** Takes a whole folder with everything inside. */
    folder?: boolean;
    /** Takes more than one file at a time. */
    multiple?: boolean;
    /** Gets the files that fit, and the others with the reason. Sending them is up to the app. */
    onFilesAdd?: (files: File[], refused: RefusedFile[]) => void;
    /** What a screen reader says after files are added. */
    getStatusText?: (files: readonly File[], refused: readonly RefusedFile[]) => string;
  };

export function FileUpload({
  accept,
  children,
  className,
  disabled = false,
  folder = false,
  getStatusText = inWords,
  maxFiles,
  maxSize,
  multiple = false,
  onFilesAdd,
  ...props
}: FileUploadProps): React.ReactElement {
  const input = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState({ added: 0, id: 0, text: '' });
  const hintId = useId();
  const many = multiple || folder;
  useKeptPage();

  const take: FileUploadContextValue['take'] = (files, folders = []) => {
    const sorted = sortFiles(files, { accept, maxFiles: many ? maxFiles : 1, maxSize });
    const { fit } = sorted;
    const refused = [
      ...folders.map((file): RefusedFile => ({ file, reason: 'folder' })),
      ...sorted.refused,
    ];
    if (fit.length + refused.length === 0) return;
    setStatus(({ added, id }) => ({
      added: fit.length > 0 ? added + 1 : added,
      id: id + 1,
      text: getStatusText(fit, refused),
    }));
    onFilesAdd?.(fit, refused);
  };

  const open = (capture?: Camera) => {
    if (capture) input.current?.setAttribute('capture', capture);
    if (!capture) input.current?.removeAttribute('capture');
    input.current?.click();
  };

  const pick = ({ currentTarget }: React.ChangeEvent<HTMLInputElement>) => {
    take([...(currentTarget.files ?? [])]);
    // An empty input lets people pick the same file again.
    currentTarget.value = '';
  };

  return (
    <FileUploadContext value={{ added: status.added, disabled, folder, hintId, open, take }}>
      <div
        className={cn('flex w-full min-w-0 flex-col gap-2', className)}
        data-disabled={disabled ? '' : undefined}
        data-slot="file-upload"
        {...props}
      >
        {children}
        <input
          accept={accept}
          aria-hidden="true"
          data-slot="file-upload-input"
          disabled={disabled}
          hidden
          multiple={many}
          onChange={pick}
          ref={input}
          tabIndex={-1}
          type="file"
          {...(folder ? { webkitdirectory: '' } : {})}
        />
        <output className="sr-only" data-slot="file-upload-status">
          <span key={status.id}>{status.text}</span>
        </output>
      </div>
    </FileUploadContext>
  );
}

const isControl = (target: EventTarget) =>
  target instanceof Element && target.closest('a,button,input,label,select,textarea') !== null;

// How a file comes in: it is held over the area, let go there, or the area itself is pressed.
const useArea = () => {
  const { disabled, folder, open, take } = useFileUpload();
  const [over, setOver] = useState(false);

  const hold = (event: React.DragEvent) => {
    if (!hasFiles(event.dataTransfer)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = disabled ? 'none' : 'copy';
    setOver(!disabled);
  };

  const leave = ({ currentTarget, relatedTarget }: React.DragEvent) => {
    if (relatedTarget instanceof Node && currentTarget.contains(relatedTarget)) return;
    setOver(false);
  };

  const drop = async (event: React.DragEvent) => {
    if (!hasFiles(event.dataTransfer)) return;
    event.preventDefault();
    setOver(false);
    if (disabled) return;
    const { files, folders } = await readDrop(event.dataTransfer, folder);
    take(files, folders);
  };

  // A press anywhere on the area is a short way to its button, for people with a mouse.
  const press = ({ target }: React.MouseEvent) => {
    if (!disabled && !isControl(target)) open();
  };

  return {
    disabled,
    dropHandlers: { onDragEnter: hold, onDragLeave: leave, onDragOver: hold, onDrop: drop },
    over,
    press,
  };
};

export function FileUploadArea({
  className,
  render,
  variant = 'default',
  ...props
}: useRender.ComponentProps<'div'> & {
  /**
   * Compact is one row, for a form with many fields. Bare has no look and no press of its own: it
   * takes the files people drop on a whole card or page.
   */
  variant?: 'default' | 'compact' | 'bare';
}): React.ReactElement {
  const { disabled, dropHandlers, over, press } = useArea();
  const isBare = variant === 'bare';

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn(
          'group/file-upload-area relative min-w-0',
          !isBare && [
            'flex cursor-pointer items-center gap-3 rounded-xl border border-foreground/22 border-dashed bg-background text-base transition-[background-color,border-color,box-shadow] duration-150 sm:text-sm dark:bg-input/16',
            'in-data-invalid:border-destructive/56',
            'data-over:border-primary data-over:border-solid data-over:bg-primary/5 data-over:ring-[3px] data-over:ring-primary/12',
            'data-disabled:cursor-default data-disabled:bg-muted data-disabled:opacity-64',
          ],
          variant === 'default' && 'flex-col justify-center px-6 py-6 text-center',
          variant === 'compact' && '@container/file-upload-area min-h-14 px-3 py-2',
          className
        ),
        ...dropHandlers,
        ...(isBare ? {} : { onClick: press }),
      },
      props
    ),
    render,
    state: { disabled, over, slot: 'file-upload-area', variant },
  });
}

// Covers a bare area while a file is held over it, and says what happens on letting go.
export function FileUploadOverlay({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn(
        'pointer-events-none invisible absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-primary bg-background/92 p-4 text-center text-sm opacity-0 ring-[3px] ring-primary/12 transition-opacity duration-150 group-data-over/file-upload-area:visible group-data-over/file-upload-area:opacity-100',
        className
      )}
      data-slot="file-upload-overlay"
      {...props}
    />
  );
}

// Each sheet stands in the middle. Its place in the fan is a transform, so the sheets can gather into
// one pile and open again.
const sheet =
  '[transform-box:fill-box] [transform-origin:center] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none';

const pile = { back: 'translate(0px, 2px) rotate(0deg)', front: 'translate(0px, 2px) scale(0.92)' };

const gather = (element: Element | null, transform: string) =>
  element?.animate([{ offset: 0.4, transform }], { duration: 500, easing: 'ease-in-out' });

const movesLess = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function FileUploadPapers({
  className,
  ...props
}: React.ComponentProps<'svg'>): React.ReactElement {
  const { added } = useFileUpload();
  const left = useRef<SVGGElement>(null);
  const right = useRef<SVGGElement>(null);
  const front = useRef<SVGGElement>(null);

  // The animation has no first and no last step, so it starts from wherever the sheets are.
  useEffect(() => {
    if (added === 0 || movesLess()) return;
    gather(left.current, pile.back);
    gather(right.current, pile.back);
    gather(front.current, pile.front);
  }, [added]);

  return (
    <svg
      aria-hidden="true"
      className={cn(
        'pointer-events-none h-auto w-27.5 shrink-0 overflow-visible fill-none in-data-[variant=compact]:w-14 @max-[19rem]/file-upload-area:hidden',
        className
      )}
      data-slot="file-upload-papers"
      viewBox="0 0 96 58"
      {...props}
    >
      <g
        className={cn(
          sheet,
          'transform-[translate(-17px,1px)_rotate(-10deg)] group-hover/file-upload-area:transform-[translate(-20px,1px)_rotate(-13deg)] group-data-over/file-upload-area:transform-[translate(-25px,2px)_rotate(-18deg)] starting:transform-[translate(0px,2px)_rotate(0deg)] starting:opacity-0'
        )}
        ref={left}
      >
        <rect
          className="fill-background stroke-foreground/18"
          height="38"
          rx="6"
          width="30"
          x="33"
          y="11"
        />
        <path
          className="stroke-foreground/16"
          d="M40 21.5h8M40 27.5h12M40 33.5h10"
          strokeLinecap="round"
          strokeWidth="2"
        />
      </g>
      <g
        className={cn(
          sheet,
          'transform-[translate(17px,1px)_rotate(10deg)] group-hover/file-upload-area:transform-[translate(20px,1px)_rotate(13deg)] group-data-over/file-upload-area:transform-[translate(25px,2px)_rotate(18deg)] starting:transform-[translate(0px,2px)_rotate(0deg)] starting:opacity-0'
        )}
        ref={right}
      >
        <rect
          className="fill-background stroke-foreground/18"
          height="38"
          rx="6"
          width="30"
          x="33"
          y="11"
        />
        <path
          className="stroke-foreground/24"
          d="m42.5 38.5 5-7 4 5 2-2 4 4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <circle className="fill-foreground/24" cx="54" cy="22.5" r="2.5" />
      </g>
      <g
        className={cn(
          sheet,
          'group-hover/file-upload-area:transform-[translate(0px,-1px)] group-data-over/file-upload-area:transform-[translate(0px,-6px)]'
        )}
        ref={front}
      >
        <rect className="fill-black/7" height="42" rx="7" width="32" x="32" y="10" />
        <rect
          className="fill-background stroke-foreground/18 transition-colors duration-150 group-data-over/file-upload-area:fill-primary group-data-over/file-upload-area:stroke-primary"
          height="43"
          rx="7"
          width="33"
          x="31.5"
          y="7.5"
        />
        <path
          className="stroke-foreground/80 transition-colors duration-150 group-data-over/file-upload-area:stroke-primary-foreground"
          d="M48 34.5v-11M42.5 29l5.5-5.5 5.5 5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

export function FileUploadHeader({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col items-center gap-0.5 text-balance in-data-[variant=compact]:flex-1 in-data-[variant=compact]:items-start',
        className
      )}
      data-slot="file-upload-header"
      {...props}
    />
  );
}

export function FileUploadTitle({
  children,
  className,
  over,
  ...props
}: React.ComponentProps<'div'> & {
  /** Takes the place of the title while a file is held over the area. */
  over?: React.ReactNode;
}): React.ReactElement {
  return (
    <div
      className={cn('font-semibold group-data-over/file-upload-area:text-primary', className)}
      data-slot="file-upload-title"
      {...props}
    >
      {over === undefined ? (
        children
      ) : (
        <>
          <span className="group-data-over/file-upload-area:hidden">{children}</span>
          <span className="hidden group-data-over/file-upload-area:inline">{over}</span>
        </>
      )}
    </div>
  );
}

export function FileUploadDescription({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  const { hintId } = useFileUpload();

  return (
    <div
      className={cn('text-muted-foreground text-sm sm:text-[0.8125rem]/4.5', className)}
      data-slot="file-upload-description"
      id={hintId}
      {...props}
    />
  );
}

const together = (...ids: (string | undefined)[]) => ids.filter(Boolean).join(' ');

// The button is the control of a Field. Its name is the label of the field and its own words, so a
// screen reader says “Delivery note, Choose file”.
export function FileUploadTrigger({
  capture,
  disabled = false,
  onClick,
  ...props
}: React.ComponentProps<typeof Button> & {
  /** Opens the camera on a phone: environment for the back one, user for the front one. */
  capture?: Camera;
}): React.ReactElement {
  const { disabled: allDisabled, hintId, open } = useFileUpload();

  return (
    <FieldPrimitive.Control
      disabled={disabled || allDisabled}
      render={({ 'aria-describedby': about, 'aria-labelledby': label, id, ...control }) => (
        <Button
          size="sm"
          variant="outline"
          {...control}
          aria-describedby={together(about, hintId)}
          aria-labelledby={label && together(label, id)}
          data-slot="file-upload-trigger"
          id={id}
          type="button"
          {...props}
          onClick={(event) => {
            onClick?.(event);
            if (!event.defaultPrevented) open(capture);
          }}
        />
      )}
    />
  );
}

export function FileUploadList({
  className,
  render,
  ...props
}: useRender.ComponentProps<'ul'>): React.ReactElement {
  return useRender({
    defaultTagName: 'ul',
    props: {
      'data-slot': 'file-upload-list',
      ...props,
      className: cn('flex min-w-0 flex-col *:not-first:border-t', className),
    },
    render,
  });
}

export function FileUploadItem({
  className,
  render,
  state,
  ...props
}: useRender.ComponentProps<'li'> & {
  state?: 'waiting' | 'sending' | 'failed';
}): React.ReactElement {
  return useRender({
    defaultTagName: 'li',
    props: {
      'data-slot': 'file-upload-item',
      'data-state': state,
      ...props,
      className: cn(
        'group/file-upload-item flex min-h-14 min-w-0 items-center gap-3 py-2 text-base sm:text-sm',
        className
      ),
    },
    render,
  });
}

const tiles: Record<FileKind, string> = {
  archive: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  image: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  other: 'bg-foreground/6 text-muted-foreground',
  pdf: 'bg-danger-500/8 text-destructive-foreground dark:bg-danger-400/16',
  sheet: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  text: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
};

// The browser keeps the bytes of a picture until its address is given back.
const FilePicture = ({ file }: { file: File }) => {
  const show = useCallback(
    (image: HTMLImageElement) => {
      const address = URL.createObjectURL(file);
      image.setAttribute('src', address);
      return () => URL.revokeObjectURL(address);
    },
    [file]
  );
  return <img alt="" className="size-full object-cover" ref={show} />;
};

export function FileUploadItemIcon({
  children,
  className,
  file,
  name,
  ...props
}: React.ComponentProps<'span'> & {
  /** The name of the file. Its ending gives the word and the color. */
  name: string;
  /** A picture shows itself. */
  file?: File;
}): React.ReactElement {
  const { kind, label } = fileKind(name);
  const isPicture = file?.type.startsWith('image/') ?? false;

  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md font-bold text-[0.6875rem] leading-none group-data-[state=waiting]/file-upload-item:opacity-64 *:[img]:size-full *:[img]:object-cover',
        tiles[kind],
        className
      )}
      data-kind={kind}
      data-slot="file-upload-item-icon"
      {...props}
    >
      {children ?? (file && isPicture ? <FilePicture file={file} /> : label)}
    </span>
  );
}

export function FileUploadItemContent({
  className,
  ...props
}: React.ComponentProps<'div'>): React.ReactElement {
  return (
    <div
      className={cn('flex min-w-0 flex-1 flex-col gap-0.5', className)}
      data-slot="file-upload-item-content"
      {...props}
    />
  );
}

export function FileUploadItemName({
  className,
  ...props
}: React.ComponentProps<'span'>): React.ReactElement {
  return (
    <span
      className={cn(
        'min-w-0 flex-1 truncate font-medium leading-4.5 group-data-[state=waiting]/file-upload-item:text-muted-foreground',
        className
      )}
      data-slot="file-upload-item-name"
      {...props}
    />
  );
}

export function FileUploadItemNote({
  className,
  ...props
}: React.ComponentProps<'span'>): React.ReactElement {
  return (
    <span
      className={cn(
        'text-muted-foreground text-xs group-data-[state=failed]/file-upload-item:text-destructive-foreground',
        className
      )}
      data-slot="file-upload-item-note"
      {...props}
    />
  );
}

export function FileUploadItemProgress({
  className,
  ...props
}: React.ComponentProps<typeof Progress>): React.ReactElement {
  return (
    <Progress
      className={cn('py-0.5 *:data-[slot=progress-track]:h-1', className)}
      {...props}
      data-slot="file-upload-item-progress"
    />
  );
}

export function FileUploadItemRemove({
  children = <XIcon />,
  ...props
}: React.ComponentProps<typeof Button> & { 'aria-label': string }): React.ReactElement {
  return (
    <Button data-slot="file-upload-item-remove" size="icon-sm" variant="ghost" {...props}>
      {children}
    </Button>
  );
}
