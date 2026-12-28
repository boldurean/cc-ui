import { CopyIcon, XIcon } from 'lucide-react';
import type { ComponentProps } from 'react';
import type { CopyState } from '@/registry/default/hooks/use-copy';
import { cn } from 'cn';

const swap =
  'col-start-1 row-start-1 transition-[opacity,scale,filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';
const away = 'scale-50 opacity-0 blur-[3px]';

const drawing =
  'transition-[stroke-dashoffset] duration-200 ease-out [stroke-dasharray:1] motion-reduce:transition-none';

const Tick = ({ isShown }: { isShown: boolean }) => (
  <svg
    aria-hidden="true"
    className={cn(swap, !isShown && away)}
    fill="none"
    height="24"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
    width="24"
  >
    <path
      className={cn(drawing, isShown ? 'delay-75 [stroke-dashoffset:0]' : '[stroke-dashoffset:1]')}
      d="m4 12 5 5L20 6"
      pathLength="1"
    />
  </svg>
);

export function CopyStateIcon({
  state,
  className,
  ...props
}: ComponentProps<'span'> & { state: CopyState }): React.ReactElement {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-grid shrink-0 place-items-center', className)}
      data-slot="copy-state-icon"
      data-state={state}
      {...props}
    >
      <CopyIcon className={cn(swap, state !== 'idle' && away)} />
      <Tick isShown={state === 'copied'} />
      <XIcon className={cn(swap, 'text-destructive-foreground', state !== 'failed' && away)} />
    </span>
  );
}
