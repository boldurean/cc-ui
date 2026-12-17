/* oxlint-disable cc-ui/icon-button-name, cc-ui/one-main-button, cc-ui/button-words, cc-ui/field-label
   -- This screen starts with every fault our rules find, and loses them one by one. */
import { Trash2Icon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Says } from '@/components/docs/check/advice';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import { cn } from 'cn';

const ring = 'ring-2 ring-primary ring-offset-2 ring-offset-background dark:ring-docs-ink';
const arrives = 'transition-opacity duration-300 starting:opacity-0 motion-reduce:transition-none';

type PartProps = { now: boolean; children: ReactNode; className?: string };

// What the fix is about stands in full color, the rest steps back.
const Part = ({ now, children, className }: PartProps) => (
  <div
    className={cn('transition-opacity duration-300', now ? 'opacity-100' : 'opacity-45', className)}
  >
    {children}
  </div>
);

type ScreenProps = {
  /** How many fixes are in. */
  fixed: number;
  /** The fix on show, or undefined once everything is fixed. */
  step?: number;
};

/** The screen that the code on the left draws: an order, and the window that asks about it. */
export const ExampleScreen = ({ fixed, step }: ScreenProps) => {
  const isDone = step === undefined;
  const hasName = fixed > 0;

  return (
    <div
      inert
      aria-hidden="true"
      className="mx-auto flex w-full max-w-84 flex-col gap-6 pt-14 pb-8 text-foreground"
    >
      <Part now={isDone || step === 0} className="relative">
        <Says
          className={cn(
            'absolute right-1 bottom-full mb-2',
            !(isDone || step === 0) && 'invisible'
          )}
        >
          <span key={String(hasName)} className={arrives}>
            {hasName ? '“Delete the order, button”' : '“Button”'}
          </span>
        </Says>
        <div className="flex items-center gap-3 rounded-xl border bg-background py-2 pr-2 pl-4 text-sm">
          <p className="min-w-0 flex-1 truncate">
            <span className="font-medium">PO-48213</span>{' '}
            <span className="text-muted-foreground">4 core switches</span>
          </p>
          <Button
            aria-label={hasName ? 'Delete the order' : undefined}
            className={cn(step === 0 && ring)}
            size="icon"
            variant="outline"
          >
            <Trash2Icon />
          </Button>
        </div>
      </Part>
      <Part now={step !== 0}>
        <Card className="shadow-lg/5">
          {fixed > 1 ? (
            <CardHeader className={arrives}>
              <CardTitle className="text-lg">Delete this order?</CardTitle>
            </CardHeader>
          ) : null}
          <CardPanel className="flex flex-col gap-3">
            {fixed > 1 ? null : (
              <p className={cn('w-max rounded-xs text-sm', step === 1 && ring)}>
                Delete this order?
              </p>
            )}
            {fixed > 2 ? (
              <Field className={arrives}>
                <FieldLabel>Reason</FieldLabel>
                <Input />
              </Field>
            ) : (
              <Input className={cn(step === 2 && ring)} placeholder="Reason" />
            )}
          </CardPanel>
          <CardFooter className="justify-end gap-2">
            <Button
              key={fixed > 3 ? 'keep' : 'no'}
              className={cn(arrives, (step === 3 || step === 5) && ring)}
              variant={fixed > 5 ? 'outline' : 'default'}
            >
              {fixed > 3 ? 'Keep the order' : 'No'}
            </Button>
            <Button
              key={fixed > 4 ? 'delete' : 'yes'}
              className={cn(arrives, step === 4 && ring)}
              variant={fixed > 4 ? 'destructive' : 'default'}
            >
              {fixed > 4 ? 'Delete the order' : 'Yes'}
            </Button>
          </CardFooter>
        </Card>
      </Part>
    </div>
  );
};
