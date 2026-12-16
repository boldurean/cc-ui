'use client';

import { CheckIcon } from 'lucide-react';
import { type RefObject, useEffect, useId, useRef, useState } from 'react';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/registry/default/ui/alert-dialog';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Label } from '@/registry/default/ui/label';

const deletingMs = 1200;

const facts = [
  { name: '12 devices', value: 'Move to rack C4' },
  { name: 'Power', value: 'Off since 09:40' },
];

type Step = 'idle' | 'asking' | 'deleting' | 'deleted';

const Facts = () => (
  <dl className="rounded-lg bg-muted px-3.5 py-2 text-sm">
    {facts.map(({ name, value }) => (
      <div className="flex justify-between gap-4 py-1.25" key={name}>
        <dt className="text-muted-foreground">{name}</dt>
        <dd className="text-right font-medium tabular-nums">{value}</dd>
      </div>
    ))}
  </dl>
);

type QuestionProps = {
  isDeleting: boolean;
  onDelete: () => void;
  wayOut: RefObject<HTMLButtonElement | null>;
};

// The popup leaves the page when it closes, so the box starts empty each time.
const Question = ({ isDeleting, onDelete, wayOut }: QuestionProps) => {
  const [ticked, setTicked] = useState(false);
  const [pressed, setPressed] = useState(false);
  const box = useRef<HTMLElement>(null);
  const hintId = useId();
  const missing = pressed && !ticked;

  const press = () => {
    if (ticked) return onDelete();
    setPressed(true);
    box.current?.focus();
  };

  return (
    <>
      <div className="flex flex-col gap-4 px-6 pb-6">
        <Facts />
        <div className="flex flex-col gap-1">
          <Label className="font-normal">
            <Checkbox
              aria-describedby={hintId}
              aria-invalid={missing || undefined}
              checked={ticked}
              disabled={isDeleting}
              onCheckedChange={setTicked}
              ref={box}
            />
            All cables are out
          </Label>
          <p
            aria-live="polite"
            className={`ps-6.5 text-xs sm:ps-6 ${missing ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
            id={hintId}
          >
            {missing ? 'Tick this first, then delete' : 'Power and network, front and back'}
          </p>
        </div>
      </div>
      <AlertDialogFooter>
        <AlertDialogClose disabled={isDeleting} ref={wayOut} render={<Button variant="ghost" />}>
          Keep it
        </AlertDialogClose>
        <Button
          className="data-disabled:pointer-events-none"
          focusableWhenDisabled
          loading={isDeleting}
          onClick={press}
          variant="destructive"
        >
          Delete rack C3
        </Button>
      </AlertDialogFooter>
    </>
  );
};

export function Button52() {
  const [step, setStep] = useState<Step>('idle');
  const wayOut = useRef<HTMLButtonElement>(null);
  const isDeleting = step === 'deleting';
  const isDeleted = step === 'deleted';

  useEffect(() => {
    if (!isDeleting) return undefined;
    const timer = window.setTimeout(() => setStep('deleted'), deletingMs);
    return () => window.clearTimeout(timer);
  }, [isDeleting]);

  // Escape does not close the question while the rack is being deleted.
  const changeOpen = (open: boolean) => {
    if (isDeleting) return;
    setStep(open ? 'asking' : 'idle');
  };

  return (
    <AlertDialog onOpenChange={changeOpen} open={step === 'asking' || isDeleting}>
      <Card className="w-full max-w-82">
        <CardHeader>
          <CardTitle>Rack C3</CardTitle>
          <CardDescription aria-live="polite">
            {isDeleted ? 'Its 12 devices go to rack C4' : 'Dublin, Hall 1, 12 devices'}
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <CardDescription>{isDeleted ? 'Off the plan' : 'Power is off'}</CardDescription>
          <AlertDialogTrigger
            disabled={isDeleted}
            render={
              <Button
                className="min-w-30 data-disabled:pointer-events-none sm:min-w-28"
                focusableWhenDisabled
                icon={isDeleted ? <CheckIcon aria-hidden="true" /> : undefined}
                variant="destructive-outline"
              />
            }
          >
            {isDeleted ? 'Deleted' : 'Delete rack…'}
          </AlertDialogTrigger>
        </CardFooter>
      </Card>
      <AlertDialogPopup className="sm:max-w-92" initialFocus={wayOut}>
        <AlertDialogHeader className="pb-4">
          <AlertDialogTitle>Delete rack C3?</AlertDialogTitle>
          <AlertDialogDescription>
            The plan forgets it, and nobody can bring it back.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {/* Still off while the popup fades out, so the loader does not turn back into words. */}
        <Question
          isDeleting={isDeleting || isDeleted}
          onDelete={() => setStep('deleting')}
          wayOut={wayOut}
        />
      </AlertDialogPopup>
    </AlertDialog>
  );
}
