import type { ComponentType } from 'react';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';
import { LaptopOrderWithoutGuidelines } from '@/snippets/guidelines-broken';
import { LaptopOrder } from '@/snippets/guidelines-kept';
import { cn } from 'cn';

// One card, with the guidelines and against them. The words stand here once, for the page and for
// its Markdown. On a wide page each note stands level with the part it talks about: the laptop, the
// fields and the buttons. `place` is how far down that part is.
type Note = { title: string; text: string; place: string };
type Side = {
  id: string;
  label: string;
  snippet: string;
  card: ComponentType;
  line: string;
  notes: readonly Note[];
};

export const guidelineSides: readonly Side[] = [
  {
    id: 'kept',
    label: 'With the guidelines',
    snippet: 'guidelines-kept',
    card: LaptopOrder,
    line: 'bg-success',
    notes: [
      {
        title: 'The icon has a name',
        text: 'A screen reader says “Remove laptop, button”.',
        place: '@xl:top-18',
      },
      {
        title: 'Every field has a label',
        text: 'The laptop is for Anton, and Fergal approves it.',
        place: '@xl:top-46',
      },
      {
        title: 'One filled button, clear words',
        text: 'Order laptop sends the order.',
        place: '@xl:top-69',
      },
    ],
  },
  {
    id: 'broken',
    label: 'Against them',
    snippet: 'guidelines-broken',
    card: LaptopOrderWithoutGuidelines,
    line: 'bg-destructive',
    notes: [
      {
        title: 'The icon has no name',
        text: 'A screen reader says “button”, and nothing more.',
        place: '@xl:top-18',
      },
      {
        title: 'The fields have no labels',
        text: 'Who gets the laptop, and who approves it?',
        place: '@xl:top-37',
      },
      {
        title: 'Two filled buttons, vague words',
        text: 'Which one sends the order?',
        place: '@xl:top-57',
      },
    ],
  },
];

const NoteItem = ({ title, text, place, line }: Note & Pick<Side, 'line'>) => (
  <li
    className={cn('flex items-center gap-3 @xl:absolute @xl:inset-x-0 @xl:-translate-y-1/2', place)}
  >
    <span
      aria-hidden="true"
      className={cn(
        'w-0.5 shrink-0 self-stretch rounded-full opacity-50 @xl:h-px @xl:w-8 @xl:self-center',
        line
      )}
    />
    <span className="text-sm leading-5 text-muted-foreground">
      <strong className="block font-semibold text-foreground">{title}</strong>
      {text}
    </span>
  </li>
);

const Panel = ({ id, card: Scene, line, notes }: Side) => (
  // Both panels lie in one place, so the page below never moves when people switch.
  <TabsPanel
    value={id}
    keepMounted
    render={<div hidden={false} />}
    className="col-start-1 row-start-1 grid content-start justify-items-center gap-5 rounded-2xl focus-visible:ring-2 focus-visible:ring-ring data-ending-style:invisible data-ending-style:grid data-hidden:invisible @xl:grid-cols-[minmax(0,1fr)_17.5rem] @xl:gap-0"
  >
    {/* A picture of a card. The notes say in words what matters on it. */}
    <div inert className="w-full max-w-96 @xl:max-w-none">
      <Scene />
    </div>
    <ul className="relative flex w-full max-w-96 flex-col gap-3 @xl:max-w-none">
      {notes.map((note) => (
        <NoteItem key={note.title} {...note} line={line} />
      ))}
    </ul>
  </TabsPanel>
);

export const GuidelineSwitch = () => (
  <Tabs
    defaultValue="kept"
    className="not-prose @container my-6 items-center gap-6 rounded-2xl bg-muted px-4 pt-4 pb-5 @md:px-6 @md:pb-7"
  >
    <TabsList aria-label="The same card">
      {guidelineSides.map(({ id, label }) => (
        <TabsTab key={id} value={id} className="text-sm">
          {label}
        </TabsTab>
      ))}
    </TabsList>
    <div className="grid w-full">
      {guidelineSides.map((side) => (
        <Panel key={side.id} {...side} />
      ))}
    </div>
  </Tabs>
);
