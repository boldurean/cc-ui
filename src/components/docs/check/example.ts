// The example on the page. It mends itself, one fault after the other, and types every change.

const broken = `<Dialog>
  <DialogTrigger asChild>
    <Button size="icon">
      <Trash2 />
    </Button>
  </DialogTrigger>
  <DialogContent>
    <p>Delete this order?</p>
    <Input placeholder="Reason" />
    <DialogFooter>
      <Button>No</Button>
      <Button>Yes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`;

/** `line` is where the fix is typed, `faults` the lines our rules mark before it. */
type Change = { rule: string; line: number; faults: readonly number[]; from: string; to: string };

const changes: readonly Change[] = [
  {
    rule: 'icon-button-name',
    line: 3,
    faults: [3, 7, 9, 11, 12],
    from: 'size="icon"',
    to: 'size="icon" aria-label="Delete the order"',
  },
  {
    rule: 'overlay-title',
    line: 8,
    faults: [7, 9, 11, 12],
    from: '<p>Delete this order?</p>',
    to: '<DialogTitle>Delete this order?</DialogTitle>',
  },
  {
    rule: 'field-label',
    line: 9,
    faults: [9, 11, 12],
    from: '<Input placeholder="Reason" />',
    to: '<Label htmlFor="reason">Reason</Label>\n    <Input id="reason" />',
  },
  {
    rule: 'button-words',
    line: 12,
    faults: [12, 13],
    from: '<Button>No</Button>',
    to: '<Button>Keep the order</Button>',
  },
  {
    rule: 'button-words',
    line: 13,
    faults: [13],
    from: '<Button>Yes</Button>',
    to: '<Button variant="destructive">Delete the order</Button>',
  },
  {
    rule: 'one-main-button',
    line: 12,
    faults: [13],
    from: '<Button>Keep',
    to: '<Button variant="outline">Keep',
  },
];

export type Step = Omit<Change, 'from' | 'to'> & { before: string; after: string };

/** The fixes in their order, each with the whole code before and after it. */
export const steps: readonly Step[] = changes.reduce<readonly Step[]>((done, change) => {
  const before = done.at(-1)?.after ?? broken;
  const { from, to, ...step } = change;
  return [...done, { ...step, before, after: before.replace(from, to) }];
}, []);

export const fixedCode = steps.at(-1)?.after ?? broken;

const sharedStart = (a: string, b: string) => {
  const end = [...a].findIndex((letter, index) => letter !== b[index]);
  return end === -1 ? a.length : end;
};
const reversed = (text: string) => [...text].toReversed().join('');

/** The code while somebody types the change: first the old words go, then the new ones come.
 *  `typed` is where the new words stand so far. */
export const typedBetween = (before: string, after: string, progress: number) => {
  const start = sharedStart(before, after);
  const end = sharedStart(reversed(before.slice(start)), reversed(after.slice(start)));
  const old = before.slice(start, before.length - end);
  const fresh = after.slice(start, after.length - end);
  const letters = old.length + fresh.length;
  const pressed = Math.round(letters * Math.min(Math.max(progress, 0), 1));
  const shown =
    pressed < old.length
      ? old.slice(0, old.length - pressed)
      : fresh.slice(0, pressed - old.length);

  return {
    code: `${before.slice(0, start)}${shown}${after.slice(after.length - end)}`,
    typed: { start, end: pressed < old.length ? start : start + shown.length },
    caret: start + shown.length,
  };
};

// --- The clock of the example -------------------------------------------------------------------

/** Time to look at the fault, to type the fix, and to read the rule, in milliseconds. */
const pace = { look: 1600, type: 1000, read: 3600 };
const typingTick = 40;

export type Clock = { step: number; ms: number };
export const start: Clock = { step: 0, ms: 0 };
export const finish: Clock = { step: steps.length, ms: 0 };

/** Right after a fix is typed: what a press on a step shows. */
export const typedAt = (step: number): Clock => ({ step, ms: pace.look + pace.type });

export const isFinished = ({ step }: Clock) => step >= steps.length;
export const progressOf = ({ ms }: Clock) => (ms - pace.look) / pace.type;

/** How long nothing changes from here, so the page does not work for nothing. */
export const pauseAfter = ({ ms }: Clock) => {
  if (ms < pace.look) return pace.look - ms;
  if (ms < pace.look + pace.type) return typingTick;
  return pace.look + pace.type + pace.read - ms;
};

export const tick = (clock: Clock): Clock => {
  const ms = clock.ms + pauseAfter(clock);
  return ms >= pace.look + pace.type + pace.read
    ? { step: clock.step + 1, ms: 0 }
    : { ...clock, ms };
};
