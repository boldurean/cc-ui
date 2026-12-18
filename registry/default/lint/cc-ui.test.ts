import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import plugin from '@/registry/default/lint/cc-ui.mjs';

// Every case is a whole file, the way it stands in an app. `wrong` has to be caught by the rule it
// is listed under and by no other. `right` has to pass all of them.
const imports = `import { Alert, AlertAction } from '@/components/ui/alert';
import { DrawerContent, DrawerTitle } from '@workspace/ui/components/drawer';
import { FormItem, FormLabel } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Card, CardFooter } from '@/components/ui/card';
import { Dialog, DialogClose, DialogPopup, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { PopoverPopup, PopoverTrigger } from '@/components/ui/popover';
import { SheetPopup } from '@/components/ui/sheet';
import { StepperPanel } from '@/components/ui/stepper';
import { TooltipTrigger } from '@/components/ui/tooltip';
`;

// The docs show a found and a right case for every rule, under the name of the rule.
const page = readFileSync(resolve('content/docs/lint.mdx'), 'utf8');
const shownFor = (rule: string) => {
  const [, code = ''] =
    new RegExp(`### ${rule}\\n[\\s\\S]*?\`\`\`tsx\\n([\\s\\S]*?)\`\`\``).exec(page) ?? [];
  const [found = '', right = ''] = code
    .split('// Right')
    .map((part) => part.replace('// Found', ''));
  return { found: found.trim(), right: right.trim() };
};

const cases = {
  'one-main-button': {
    wrong: [
      '<Card><CardFooter><Button>Save</Button><Button>Send order</Button></CardFooter></Card>',
      '<StepperPanel><Button>Skip</Button><Button>Continue</Button></StepperPanel>',
      '<DialogPopup><DialogTitle>Delete</DialogTitle><Button>Keep it</Button><DialogClose render={<Button variant="destructive" />}>Delete order</DialogClose></DialogPopup>',
    ],
    right: [
      '<Card><Button variant="outline">Save draft</Button><Button>Send order</Button></Card>',
      '<Card>{isSent ? <Button>Order again</Button> : <Button>Send order</Button>}</Card>',
      '<Card><Button>Open</Button><DialogPopup><DialogTitle>Order</DialogTitle><Button>Send order</Button></DialogPopup></Card>',
      '<Card><StepperPanel><Button>Continue</Button></StepperPanel><StepperPanel><Button>Send order</Button></StepperPanel></Card>',
      '<Card><Button {...props}>Save</Button><Button>Send order</Button></Card>',
      '<Card><Button variant={look}>Save</Button><Button>Send order</Button></Card>',
      '<div><Button>Small</Button><Button>Large</Button></div>',
    ],
  },
  'overlay-title': {
    wrong: [
      '<DialogPopup><p>Delete this order?</p></DialogPopup>',
      '<SheetPopup><h2>Order</h2></SheetPopup>',
      '<DrawerContent><h2>Order</h2></DrawerContent>',
    ],
    right: [
      '<DialogPopup><DialogTitle>Delete this order?</DialogTitle></DialogPopup>',
      '<DialogPopup aria-label="Search"><p>Type a name</p></DialogPopup>',
      '<DialogPopup><OrderForm /></DialogPopup>',
      '<DialogPopup>{children}</DialogPopup>',
      '<DrawerContent><DrawerTitle>Order</DrawerTitle></DrawerContent>',
    ],
  },
  'icon-button-name': {
    wrong: [
      '<Button size="icon"><TrashIcon /></Button>',
      '<PopoverTrigger render={<Button size="icon-sm" variant="ghost" />}><DotsIcon /></PopoverTrigger>',
      '<Button render={<a href="/orders/4821" />} size="icon"><ArrowIcon /></Button>',
    ],
    right: [
      '<Button aria-label="Delete the order" size="icon"><TrashIcon /></Button>',
      '<Button size="icon"><TrashIcon /><span className="sr-only">Delete the order</span></Button>',
      '<PopoverTrigger aria-label="More" render={<Button size="icon" />}><DotsIcon /></PopoverTrigger>',
      '<Button size="icon" {...props}><TrashIcon /></Button>',
      '<Button size="icon" variant="ghost" />',
      '<Button render={<a aria-label="Open the order" href="/orders/4821" />} size="icon"><ArrowIcon /></Button>',
      '<Button render={({ children, ...props }) => <a {...props}>{children}</a>} size="icon"><ArrowIcon /></Button>',
      '<Button render={link} size="icon"><ArrowIcon /></Button>',
    ],
  },
  'button-words': {
    wrong: [
      '<Button>OK</Button>',
      '<Button type="submit">Submit</Button>',
      '<DialogClose render={<Button variant="ghost" />}>No</DialogClose>',
    ],
    right: [
      '<Button>Delete 3 orders</Button>',
      '<Button>Submit the report</Button>',
      '<Button>{label}</Button>',
    ],
  },
  'field-label': {
    wrong: ['<Input placeholder="Serial number" />'],
    right: [
      '<Field><FieldLabel>Serial number</FieldLabel><Input placeholder="e.g. 5CD1234XYZ" /></Field>',
      '<Input aria-label="Search" placeholder="Search orders" />',
      '<Input id={id} placeholder="e.g. 5CD1234XYZ" />',
      '<SearchField><Input placeholder="Search orders" /></SearchField>',
      '<FormItem><FormLabel>Serial number</FormLabel><Input placeholder="e.g. 5CD1234XYZ" /></FormItem>',
      '<Input aria-hidden="true" placeholder="Search orders" />',
    ],
  },
  'read-only-field': {
    wrong: [
      '<Input aria-label="Date" onClick={open} readOnly value={date} />',
      '<Input aria-label="Keys" onKeyDown={record} readOnly value={keys} />',
    ],
    right: [
      '<Input aria-label="Order" readOnly value="PO-48213" />',
      '<Input aria-label="Keys" inputMode="none" onKeyDown={record} value={keys} />',
      '<Input aria-label="Keys" onKeyDown={send} readOnly={isSent} value={text} />',
    ],
  },
  'popover-width': {
    wrong: [
      '<PopoverPopup className="w-80 max-w-(--available-width)">Stock</PopoverPopup>',
      "<PopoverPopup className={cn('w-80', 'max-w-(--available-width)')}>Stock</PopoverPopup>",
    ],
    right: ['<PopoverPopup className="w-80">Stock</PopoverPopup>'],
  },
  'tooltip-on-disabled': {
    wrong: [
      '<TooltipTrigger render={<Button disabled />}>Send order</TooltipTrigger>',
      '<TooltipTrigger><Button disabled={isEmpty}>Send order</Button></TooltipTrigger>',
      '<TooltipTrigger asChild><Button disabled>Send order</Button></TooltipTrigger>',
    ],
    right: [
      '<TooltipTrigger render={<Button disabled focusableWhenDisabled />}>Send order</TooltipTrigger>',
      '<TooltipTrigger render={<Button />}>Send order</TooltipTrigger>',
    ],
  },
} as const;

type Verdict = 'wrong' | 'right';
const all = Object.entries(cases).flatMap(([rule, { wrong, right }]) => {
  const { found, right: shownRight } = shownFor(rule);
  const entries: [Verdict, string][] = [
    ...[...wrong, found].map((code): [Verdict, string] => ['wrong', code]),
    ...[...right, shownRight].map((code): [Verdict, string] => ['right', code]),
  ];
  return entries.map(([verdict, code], index) => ({
    rule,
    verdict,
    code,
    file: `${rule}-${index}.tsx`,
  }));
});

const folder = mkdtempSync(join(tmpdir(), 'cc-ui-lint-'));
const reports = new Map<string, string[]>();

beforeAll(() => {
  all.forEach(({ file, code }) =>
    writeFileSync(join(folder, file), `${imports}\nexport const Case = () => (${code});\n`)
  );
  writeFileSync(
    join(folder, 'lint.json'),
    JSON.stringify({
      jsPlugins: [resolve('registry/default/lint/cc-ui.mjs')],
      categories: { correctness: 'off' },
      rules: Object.fromEntries(Object.keys(plugin.rules).map((name) => [`cc-ui/${name}`, 'warn'])),
    })
  );
  const out = execFileSync(
    resolve('node_modules/.bin/oxlint'),
    ['-c', join(folder, 'lint.json'), '-f', 'json', folder],
    { encoding: 'utf8' }
  );
  const { diagnostics } = JSON.parse(out) as { diagnostics: { code: string; filename: string }[] };
  diagnostics.forEach(({ code, filename }) => {
    const file = filename.split('/').at(-1) ?? '';
    reports.set(file, [...(reports.get(file) ?? []), code.replace(/^cc-ui\((.+)\)$/, '$1')]);
  });
});

afterAll(() => rmSync(folder, { recursive: true }));

describe('the rules of CC UI', () => {
  it('has a case for every rule', () => {
    expect(Object.keys(cases).toSorted()).toEqual(Object.keys(plugin.rules).toSorted());
  });

  it('has a pair of examples in the docs for every rule', () => {
    const missing = Object.keys(plugin.rules).filter((rule) => {
      const { found, right } = shownFor(rule);
      return found === '' || right === '';
    });
    expect(missing).toEqual([]);
  });

  it.each(all)('$rule, $verdict: $code', ({ rule, verdict, file }) => {
    expect(reports.get(file) ?? []).toEqual(verdict === 'wrong' ? [rule] : []);
  });

  it('points every message to a page of the docs', () => {
    Object.values(plugin.rules).forEach(({ meta }) => {
      expect(meta.messages.advice).toContain(meta.docs.url);
    });
  });
});
