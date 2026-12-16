import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const people = [
  {
    initials: 'VB',
    name: 'Vasilii Boldurean',
    role: 'Site lead',
    tone: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  {
    initials: 'TC',
    name: 'Tim Collins',
    role: 'Field engineer',
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    initials: 'ML',
    name: 'Michael Lever',
    role: 'Service desk',
    tone: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    initials: 'AK',
    name: 'Anton Klymko',
    role: 'Field engineer',
    tone: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
];

const shown = people.slice(0, 3);
const everyone = `Show all ${people.length} people`;

type Person = (typeof people)[number];

const round =
  'rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background';

const Face = ({ initials, tone }: Pick<Person, 'initials' | 'tone'>) => (
  <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
    <AvatarFallback className={`text-[.625rem] ${tone}`}>{initials}</AvatarFallback>
  </Avatar>
);

const NamedFace = ({ initials, name, role, tone }: Person) => (
  <Tooltip>
    <TooltipTrigger aria-label={`${name}, ${role}`} className={`flex cursor-default ${round}`}>
      <Face initials={initials} tone={tone} />
    </TooltipTrigger>
    <TooltipPopup>
      <span className="flex gap-1.5">
        {name} <span className="text-muted-foreground">{role}</span>
      </span>
    </TooltipPopup>
  </Tooltip>
);

// A touch screen opens no tooltip, so the count opens the names in a list.
const Everyone = () => (
  <Popover>
    <Tooltip>
      <TooltipTrigger
        aria-label={everyone}
        className={`flex cursor-pointer ${round}`}
        render={<PopoverTrigger />}
      >
        <Face initials={`+${people.length - shown.length}`} tone="bg-border" />
      </TooltipTrigger>
      <TooltipPopup>{everyone}</TooltipPopup>
    </Tooltip>
    <PopoverPopup align="end" aria-label="On it">
      <ul className="flex flex-col gap-3">
        {people.map(({ initials, name, role, tone }) => (
          <li className="flex items-center gap-3" key={initials}>
            <Face initials={initials} tone={tone} />
            <div>
              <p className="font-medium text-sm leading-5">{name}</p>
              <p className="text-muted-foreground text-xs leading-4">{role}</p>
            </div>
          </li>
        ))}
      </ul>
    </PopoverPopup>
  </Popover>
);

export function Tooltip14() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>No network in Hall 2</CardTitle>
        <CardDescription>INC-2041</CardDescription>
        <CardAction>
          <Badge variant="info">In work</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4 text-sm">
        <p>Four racks lost their link at 8:15. The spare switch is in.</p>
        <div className="flex items-center gap-3">
          <p className="text-muted-foreground" id="on-it">
            On it
          </p>
          <TooltipProvider>
            <ul aria-labelledby="on-it" className="flex gap-1">
              {shown.map((person) => (
                <li key={person.initials}>
                  <NamedFace {...person} />
                </li>
              ))}
              <li>
                <Everyone />
              </li>
            </ul>
          </TooltipProvider>
        </div>
      </CardPanel>
      <CardFooter>
        <CardDescription>Next update at 10:00</CardDescription>
        <Button variant="outline">Add note</Button>
      </CardFooter>
    </Card>
  );
}
