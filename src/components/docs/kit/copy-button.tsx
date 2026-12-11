import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';
import { cn } from 'cn';

const resetAfterMs = 2000;

const iconMotion =
  'absolute inset-0 m-auto transition-[opacity,scale,filter] duration-150 ease-out motion-reduce:transition-none';

const CopyIcon = ({ hidden }: { hidden: boolean }) => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    className={cn(iconMotion, hidden && 'scale-60 opacity-0 blur-[2px]')}
  >
    <rect
      x="5.25"
      y="5.25"
      width="7.5"
      height="7.5"
      rx="1.75"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M10.75 3.25H4.75C3.92 3.25 3.25 3.92 3.25 4.75V10.75"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const TickIcon = ({ hidden }: { hidden: boolean }) => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    className={cn(iconMotion, 'text-foreground', hidden && 'scale-60 opacity-0 blur-[2px]')}
  >
    <path
      d="M3.5 8.5L6.5 11.5L12.5 4.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CopyButton = ({ value, className }: { value: string; className?: string }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const id = window.setTimeout(() => setCopied(false), resetAfterMs);
    return () => window.clearTimeout(id);
  }, [copied]);

  const handleClick = () =>
    navigator.clipboard.writeText(value).then(
      () => setCopied(true),
      () => setCopied(false)
    );

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleClick}
            aria-label={copied ? 'Copied' : 'Copy'}
            className={cn('text-muted-foreground', className)}
          />
        }
      >
        <span className="relative size-4">
          <CopyIcon hidden={copied} />
          <TickIcon hidden={!copied} />
        </span>
        <span aria-live="polite" className="sr-only">
          {copied ? 'Copied' : ''}
        </span>
      </TooltipTrigger>
      <TooltipPopup>{copied ? 'Copied' : 'Copy'}</TooltipPopup>
    </Tooltip>
  );
};
