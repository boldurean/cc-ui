// What people come to do on a screen, and the part that does it. The introduction shows them, and its
// Markdown lists them. The words say the same as the guides and Which component.

export type Job = {
  job: string;
  component: string;
  /** Why this one. */
  reasons: readonly string[];
  /** The one people mix it up with, and why that one is wrong here. */
  not: string;
};

export const jobs: readonly Job[] = [
  {
    job: 'Ask before something is lost',
    component: 'Alert dialog',
    reasons: ['It stops the work until people answer.', 'The red button says what goes.'],
    not: 'Not a toast. It leaves before people can answer.',
  },
  {
    job: 'Say that it worked',
    component: 'Toast',
    reasons: [
      'It says what people just did, and leaves on its own.',
      'With Undo in it, nobody has to be asked first.',
    ],
    not: 'Not an alert. That one stays, for something true about the page.',
  },
  {
    job: 'Let people pick one of many',
    component: 'Combobox',
    reasons: ['A few letters find the item.', 'Only items from the list count.'],
    not: 'Not a select. That one is for about ten items, read in one look.',
  },
  {
    job: 'Show how far an order is',
    component: 'Timeline',
    reasons: [
      'People see what happened, and what comes next.',
      'They worry less about a wait when they see where it ends.',
    ],
    not: 'Not a stepper. That one is for steps people go through themselves.',
  },
  {
    job: 'Compare many rows',
    component: 'Data table',
    reasons: [
      'Search, filters and sorting leave the rows that matter.',
      'What works on many rows appears when people pick them.',
    ],
    not: 'Not a plain table. That one is for ten rows that everybody reads.',
  },
  {
    job: 'Show how numbers change',
    component: 'Charts',
    reasons: [
      'People see in a second what a table shows in a minute.',
      'The page says which kind fits the question.',
    ],
    not: 'Not a data table. That one is for the exact numbers.',
  },
  {
    job: 'Collect a few answers',
    component: 'Form',
    reasons: [
      'It checks all answers when people send it, and goes to the first problem.',
      'The button says what happens next.',
    ],
    not: 'Not a button that stays off. It never says what is missing.',
  },
  {
    job: 'Open the details of a row',
    component: 'Sheet',
    reasons: [
      'It is as tall as the screen, with room for a long list.',
      'People still see the edge of the page they came from.',
    ],
    not: 'Not a dialog. That one is for a few fields, done in a minute.',
  },
  {
    job: 'Warn about this page',
    component: 'Alert',
    reasons: ['It stands next to what it is about.', 'It stays there while people read.'],
    not: 'Not a toast. It is gone after five seconds.',
  },
  {
    job: 'Turn something on',
    component: 'Switch',
    reasons: ['It happens at once, and people see it.', 'There is no Save button.'],
    not: 'Not a checkbox. That one waits for a button.',
  },
  {
    job: 'Show that it is loading',
    component: 'Skeleton',
    reasons: ['Gray shapes hold the place of what will come.', 'Nothing jumps when it arrives.'],
    not: 'Not a progress bar. That one says how much is left.',
  },
  {
    job: 'Explain an icon',
    component: 'Tooltip',
    reasons: [
      'A word or two, when the pointer rests on it.',
      'A screen reader says the same name.',
    ],
    not: 'Not for anything people need. It doesn’t open on a touch screen.',
  },
];
