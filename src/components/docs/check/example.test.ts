import { describe, expect, it } from 'vitest';
import {
  finish,
  isFinished,
  progressOf,
  start,
  steps,
  tick,
  typedAt,
  typedBetween,
} from '@/components/docs/check/example';
import { tokensOf } from '@/components/docs/check/tokens';

describe('typedBetween', () => {
  const before = '<Button>Yes</Button>';
  const after = '<Button>Delete</Button>';

  it('starts with the old code and ends with the new one', () => {
    expect(typedBetween(before, after, 0).code).toBe(before);
    expect(typedBetween(before, after, 1).code).toBe(after);
  });

  it('takes the old word away before it types the new one', () => {
    expect(typedBetween(before, after, 0.2).code).toBe('<Button>Y</Button>');
    expect(typedBetween(before, after, 0.6).code).toBe('<Button>De</Button>');
  });

  it('knows which letters are new', () => {
    const { code, typed } = typedBetween(before, after, 1);
    expect(code.slice(typed.start, typed.end)).toBe('Delete');
  });

  it.each(steps)('types $rule without a slip', ({ before: from, after: to }) => {
    expect(typedBetween(from, to, 0).code).toBe(from);
    expect(typedBetween(from, to, 1).code).toBe(to);
  });
});

describe('the clock', () => {
  const play = (clock = start, ticks = 0): number =>
    isFinished(clock) ? ticks : play(tick(clock), ticks + 1);

  it('comes to an end', () => expect(play()).toBeGreaterThan(steps.length));
  it('shows a picked step with its fix typed', () => expect(progressOf(typedAt(2))).toBe(1));
  it('has nothing to do at the end', () => expect(isFinished(finish)).toBe(true));
});

describe('tokensOf', () => {
  const kinds = (line: string) =>
    tokensOf(line)
      .filter(({ kind }) => kind !== 'plain')
      .map(({ kind, text }) => `${kind} ${text}`);

  it('tells the parts of an element apart', () => {
    expect(kinds('  <Button size="icon" onClick={open}>Yes</Button>')).toEqual([
      'tag Button',
      'attribute size',
      'string "icon"',
      'attribute onClick',
      'tag Button',
    ]);
  });

  it('leaves the apostrophes of a sentence alone', () => {
    expect(kinds("<p>People can't see what they don't need</p>")).toEqual(['tag p', 'tag p']);
  });

  it.each(['', '  ', "import { a } from 'b'; // why", '{/* a note */}', 'const x = `y`;'])(
    'loses no letter of %j',
    (line) => {
      expect(
        tokensOf(line)
          .map(({ text }) => text)
          .join('')
      ).toBe(line);
    }
  );
});
