'use client';

import { type Dispatch, type PointerEvent, type SetStateAction, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';

const signer = 'Fergal Coffey';

type Stroke = { id: number; points: string[] };
type Signature = { strokes: Stroke[]; typed: boolean };
type PadProps = { signature: Signature; onChange: Dispatch<SetStateAction<Signature>> };

const empty: Signature = { strokes: [], typed: false };

// One press without a move leaves a single point, and that is no signature yet.
const isSigned = ({ strokes, typed }: Signature) =>
  typed || strokes.some(({ points }) => points.length > 1);

const pointOf = ({ clientX, clientY, currentTarget }: PointerEvent<SVGSVGElement>) => {
  const { left, top } = currentTarget.getBoundingClientRect();
  return `${Math.round(clientX - left)},${Math.round(clientY - top)}`;
};

const addPoint = (strokes: Stroke[], point: string) =>
  strokes.map((stroke) =>
    stroke.id === strokes.length ? { ...stroke, points: [...stroke.points, point] } : stroke
  );

const Pad = ({ signature, onChange }: PadProps) => {
  const { strokes, typed } = signature;

  const startStroke = (event: PointerEvent<SVGSVGElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    const stroke = { id: strokes.length + 1, points: [pointOf(event)] };
    onChange({ strokes: [...strokes, stroke], typed: false });
  };

  // Moves can come faster than the page draws, so each point goes on top of the latest state.
  const draw = (event: PointerEvent<SVGSVGElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
      return;
    }
    const point = pointOf(event);
    onChange((current) => ({ ...current, strokes: addPoint(current.strokes, point) }));
  };

  return (
    <svg
      aria-label={isSigned(signature) ? `Signature of ${signer}` : 'Empty signature field'}
      className="h-26 w-full cursor-crosshair touch-none"
      fill="none"
      onPointerDown={startStroke}
      onPointerMove={draw}
      role="img"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      {strokes.map(({ id, points }) => (
        <polyline key={id} points={points.join(' ')} />
      ))}
      {typed && (
        <text
          className="fill-current font-light font-serif text-4xl italic"
          dominantBaseline="middle"
          stroke="none"
          textAnchor="middle"
          x="50%"
          y="55%"
        >
          {signer}
        </text>
      )}
    </svg>
  );
};

const SignField = ({ signature, onChange }: PadProps) => {
  const signed = isSigned(signature);

  return (
    <div className="rounded-xl border bg-muted px-3 pb-1" data-base-ui-swipe-ignore="">
      <Pad onChange={onChange} signature={signature} />
      <div className="flex h-10 items-center justify-between gap-3 border-t text-xs">
        <p className="text-muted-foreground">
          {signed ? `${signer}, 15 December` : 'Draw your name above'}
        </p>
        <Button
          className="-me-2"
          onClick={() => onChange(signed ? empty : { ...empty, typed: true })}
          size="xs"
          variant="ghost"
        >
          {signed ? 'Draw again' : 'Write it for me'}
        </Button>
      </div>
    </div>
  );
};

const SignForm = ({ onSign }: { onSign: () => void }) => {
  const [signature, setSignature] = useState(empty);

  return (
    <>
      <DrawerPanel>
        <SignField onChange={setSignature} signature={signature} />
      </DrawerPanel>
      <DrawerFooter className="flex-row flex-wrap *:grow *:basis-34" variant="bare">
        <DrawerClose render={<Button size="lg" variant="outline" />}>Report a problem</DrawerClose>
        <DrawerClose disabled={!isSigned(signature)} onClick={onSign} render={<Button size="lg" />}>
          Sign for 14 boxes
        </DrawerClose>
      </DrawerFooter>
    </>
  );
};

export function Drawer24() {
  const [signed, setSigned] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <Drawer>
        <DrawerTrigger render={<Button variant="outline" />}>Sign for delivery…</DrawerTrigger>
        <DrawerPopup className="sm:mx-auto sm:max-w-90" showBar showCloseButton variant="inset">
          <DrawerHeader>
            <DrawerTitle>Did all 14 boxes arrive?</DrawerTitle>
            <DrawerDescription>
              Six servers, six rail kits, two boxes of cable. Tim brought them to Dublin at 9:40.
            </DrawerDescription>
          </DrawerHeader>
          <SignForm onSign={() => setSigned(true)} />
        </DrawerPopup>
      </Drawer>
      <p aria-live="polite" className="text-muted-foreground text-sm">
        {signed ? `${signer} signed for 14 boxes` : '14 boxes wait for a signature'}
      </p>
    </div>
  );
}
