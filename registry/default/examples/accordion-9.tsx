import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Frame, FramePanel } from '@/registry/default/ui/frame';

const people = {
  VB: {
    name: 'Vasilii Boldurean',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  TC: {
    name: 'Tim Collins',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  ML: {
    name: 'Michael Lever',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  FC: {
    name: 'Fergal Coffey',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  AQ: {
    name: 'Anthony Quane',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  AK: {
    name: 'Anton Klymko',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
} as const;

type Initials = keyof typeof people;
type Member = { who: Initials; job: string };
type Team = { name: string; members: Member[] };

const teams: Team[] = [
  {
    name: 'Server rooms',
    members: [
      { who: 'VB', job: 'Opens the rooms' },
      { who: 'TC', job: 'Racks in Dublin' },
      { who: 'AK', job: 'Racks in Cork' },
      { who: 'AQ', job: 'Watches the alarms' },
    ],
  },
  {
    name: 'Purchasing',
    members: [
      { who: 'FC', job: 'Approves every order' },
      { who: 'VB', job: 'Orders for Dublin' },
      { who: 'ML', job: 'Laptops for new starters' },
    ],
  },
  {
    name: 'Field engineers',
    members: [
      { who: 'TC', job: 'Servers and disks' },
      { who: 'AK', job: 'Switches and cables' },
    ],
  },
  {
    name: 'Service desk',
    members: [
      { who: 'ML', job: 'Laptops and phones' },
      { who: 'AQ', job: 'Accounts and badges' },
    ],
  },
];

const facesShown = 2;

const Face = ({ who }: { who: Initials }) => (
  <Avatar className="[--avatar-size:--spacing(6)]">
    <AvatarFallback className={`font-semibold text-[.625rem] ${people[who].color}`}>
      {who}
    </AvatarFallback>
  </Avatar>
);

// The names are read out when the section opens, so the faces stay silent.
const Faces = ({ members }: { members: Member[] }) => (
  <span
    aria-hidden="true"
    className="ms-auto flex gap-1 group-data-panel-open:invisible @max-2xs:*:hidden"
  >
    {members.slice(0, facesShown).map(({ who }) => (
      <Face key={who} who={who} />
    ))}
    {members.length > facesShown ? (
      <Avatar className="[--avatar-size:--spacing(6)]">
        <AvatarFallback className="font-semibold text-[.625rem] text-muted-foreground">
          +{members.length - facesShown}
        </AvatarFallback>
      </Avatar>
    ) : null}
  </span>
);

const MemberRow = ({ member: { who, job } }: { member: Member }) => (
  <li className="flex min-h-12 items-center gap-3 border-t px-4 py-2 first:border-t-0">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className={`font-semibold text-[.6875rem] ${people[who].color}`}>
        {who}
      </AvatarFallback>
    </Avatar>
    <div className="flex min-w-0 flex-1 items-center justify-between gap-x-3 @max-sm:flex-col @max-sm:items-start">
      <p className="font-medium text-foreground">{people[who].name}</p>
      <p>{job}</p>
    </div>
  </li>
);

export function Accordion9() {
  return (
    <Frame className="@container w-full max-w-md">
      <Accordion defaultValue={['Purchasing']}>
        {teams.map(({ name, members }) => (
          <AccordionItem className="data-open:border-b-transparent" key={name} value={name}>
            <AccordionTrigger className="group *:data-[slot=accordion-indicator]:-rotate-90 items-center gap-2 rounded-xl px-4 py-3 *:data-[slot=accordion-indicator]:ms-2 *:data-[slot=accordion-indicator]:translate-y-0 data-panel-open:*:data-[slot=accordion-indicator]:rotate-0">
              {name}
              <span className="font-normal text-muted-foreground tabular-nums">
                {members.length}
                <span className="sr-only"> people</span>
              </span>
              <Faces members={members} />
            </AccordionTrigger>
            <AccordionPanel className="pb-0">
              <FramePanel className="p-0">
                <ul>
                  {members.map((member) => (
                    <MemberRow key={member.who} member={member} />
                  ))}
                </ul>
              </FramePanel>
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </Frame>
  );
}
