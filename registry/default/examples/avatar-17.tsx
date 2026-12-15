import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';

const people = [
  {
    name: 'Vasilii Boldurean',
    initials: 'VB',
    pixels: 24,
    size: '[--avatar-size:--spacing(6)]',
    tone: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  {
    name: 'Tim Collins',
    initials: 'TC',
    pixels: 32,
    size: '[--avatar-size:--spacing(8)]',
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    name: 'Michael Lever',
    initials: 'ML',
    pixels: 40,
    size: '[--avatar-size:--spacing(10)]',
    tone: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    name: 'Fergal Coffey',
    initials: 'FC',
    pixels: 56,
    size: '[--avatar-size:--spacing(14)]',
    tone: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
];

export function Avatar17() {
  return (
    <ul className="flex items-center gap-6">
      {people.map(({ initials, name, pixels, size, tone }) => (
        <li className="flex flex-col items-center gap-3" key={initials}>
          <span className="flex h-14 items-center">
            <Avatar aria-hidden="true" className={`font-semibold ${size}`}>
              <AvatarFallback className={tone}>{initials}</AvatarFallback>
            </Avatar>
          </span>
          <span className="text-muted-foreground text-xs tabular-nums">
            <span className="sr-only">{name}, </span>
            {pixels}
            <span className="sr-only"> pixels</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
