import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const tones = {
  cobalt: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  jade: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  iris: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  ember: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
} as const;

const events = [
  { who: 'TC', tone: 'jade', what: 'Tim left Cork for Dublin', ago: '1 minute ago', at: '11:41' },
  {
    who: 'VB',
    tone: 'cobalt',
    what: 'Vasilii counted shelf B4',
    ago: '5 minutes ago',
    at: '11:37',
  },
  {
    who: 'ML',
    tone: 'iris',
    what: 'Michael asked for 12 docking stations',
    ago: '1 hour ago',
    at: '10:40',
  },
  { who: 'FC', tone: 'ember', what: 'Fergal signed for 14 boxes', ago: '2 hours ago', at: '9:40' },
] as const;

const Ago = ({ ago, at }: { ago: string; at: string }) => {
  const full = `Tuesday, 15 December 2026, ${at}`;

  return (
    <Tooltip>
      <TooltipTrigger className="w-fit cursor-default rounded-sm text-muted-foreground text-xs leading-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background">
        <time dateTime={`2026-12-15T${at.padStart(5, '0')}`}>{ago}</time>
        <span className="sr-only">, {full}</span>
      </TooltipTrigger>
      <TooltipPopup align="start" side="bottom">
        {full}
      </TooltipPopup>
    </Tooltip>
  );
};

export function Tooltip11() {
  return (
    <div className="flex w-full max-w-82 flex-col gap-4">
      <p className="font-semibold text-base" id="what-happened">
        What happened
      </p>
      <TooltipProvider>
        <ul aria-labelledby="what-happened" className="flex flex-col gap-4">
          {events.map(({ ago, at, tone, what, who }) => (
            <li className="flex items-center gap-3" key={who}>
              <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
                <AvatarFallback className={`text-[.625rem] ${tones[tone]}`}>{who}</AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-col">
                <p className="font-medium text-sm leading-5">{what}</p>
                <Ago ago={ago} at={at} />
              </div>
            </li>
          ))}
        </ul>
      </TooltipProvider>
    </div>
  );
}
