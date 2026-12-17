import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { advice, say } from '@/components/docs/check/advice';
import { fixedCode, steps } from '@/components/docs/check/example';
import { longest, readCode } from '@/components/docs/check/read-code';
import { samples } from '@/components/docs/check/samples';
import plugin from '@/registry/default/lint/cc-ui.mjs';

const components = readdirSync('registry/default/ui').map((file) => file.replace(/\.tsx$/, ''));
const read = (code: string) => readCode(code, components);
const found = (code: string) => {
  const reading = read(code);
  return reading.kind === 'read'
    ? reading.findings.map(({ rule, line }) => `${line} ${rule}`)
    : reading;
};

describe('readCode', () => {
  it('reads a few elements without their imports', () => {
    expect(found('<Card>\n  <Input placeholder="Serial number" />\n</Card>')).toEqual([
      '2 field-label',
    ]);
  });

  it('reads the names of shadcn/ui as well as ours', () => {
    const theirs = '<DialogContent>\n  <p>Delete this order?</p>\n</DialogContent>';
    expect(found(theirs)).toEqual(['1 overlay-title']);
    expect(found(theirs.replaceAll('DialogContent', 'DialogPopup'))).toEqual(['1 overlay-title']);
  });

  it('reads elements that stand next to each other', () => {
    expect(found('<Button>OK</Button>\n<Button>Send order</Button>')).toEqual(['1 button-words']);
  });

  it('reads a whole file, with types and hooks', () => {
    const file = `'use client';
import { useState } from 'react';
import { Button as Press } from '@/components/ui/button';

type Props = { onSend: (id: string) => void };

export const Send = <Id extends string>({ onSend }: Props) => {
  const [id] = useState<Id | null>(null);
  return <Press onClick={() => onSend(id ?? '')}>Submit</Press>;
};`;
    expect(found(file)).toEqual(['9 button-words']);
  });

  it('leaves the parts of another library alone', () => {
    const reading = read("import { Button } from '@mui/material';\n<Button>OK</Button>");
    expect(reading).toEqual({ kind: 'read', findings: [], known: 0 });
  });

  it('counts the parts it knows, so a page without faults differs from one it can not judge', () => {
    expect(read('<Button>Send order</Button>')).toEqual({ kind: 'read', findings: [], known: 1 });
    expect(read('<OrderForm />')).toEqual({ kind: 'read', findings: [], known: 0 });
  });

  it('names the line where the code stops making sense', () => {
    expect(read('<Card>\n  <Button>Send order</Button>\n</Crad>')).toEqual({
      kind: 'unreadable',
      line: 3,
    });
  });

  it('does not take a whole app', () => {
    expect(read('x'.repeat(longest + 1))).toEqual({ kind: 'tooLong' });
  });

  it('never runs the code', () => {
    const trap = `<Button onClick={(() => { globalThis.wasRun = true; while (true) {} })()}>OK</Button>`;
    expect(found(trap)).toEqual(['1 button-words']);
    expect('wasRun' in globalThis).toBe(false);
  });
});

describe('the example', () => {
  it.each(steps.map((step, index) => ({ ...step, index })))(
    'mends $rule on line $line',
    ({ rule, line, faults: marked, before, after, index }) => {
      const faults = found(before);
      const lines = (faults as string[]).map((fault) => Number.parseInt(fault, 10));
      expect([...new Set(lines)]).toEqual(marked);
      expect(faults).toHaveLength(steps.length - index);
      expect(found(after)).toHaveLength(steps.length - index - 1);
      // Where the title is missing the rule names the window, and the fix stands inside it.
      const named =
        rule === 'overlay-title' || rule === 'one-main-button' ? rule : `${line} ${rule}`;
      expect((faults as string[]).some((fault) => fault.endsWith(named))).toBe(true);
    }
  );

  it('ends without a fault', () => expect(found(fixedCode)).toEqual([]));
});

describe('the samples', () => {
  it.each([
    ['Delete an order', 6],
    ['Add a laptop', 3],
    ['Send an order', 3],
  ])('%s has %i faults', (name, count) => {
    const code = samples.find((sample) => sample.name === name)?.code ?? '';
    expect(found(code)).toHaveLength(count);
  });
});

describe('the advice', () => {
  it('has words for every rule', () => {
    expect(Object.keys(advice).toSorted()).toEqual(Object.keys(plugin.rules).toSorted());
  });

  it('puts the words of the code into its own', () => {
    expect(say(advice['button-words']?.title ?? '', { words: 'OK' })).toBe(
      '“OK” leaves people to guess'
    );
  });
});
