'use client';

import { CameraIcon, XIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Textarea } from '@/registry/default/ui/textarea';

// Each photo is a small drawing: the pale shapes first, then the darker ones, then thin lines.
const photos = [
  {
    name: 'Crushed corner',
    pale: 'M8 5h34l3 8 7 3v19H8Z',
    dark: 'M26 5h8v30h-8Z',
    lines: 'm42 5 3 8 7 3',
  },
  {
    name: 'Open tape',
    pale: 'M16 14h28v21H16Z',
    dark: 'M16 14 6 5h15l9 9ZM44 14l10-9H39l-9 9Z',
    lines: '',
  },
  {
    name: 'Packing list',
    pale: 'M17 3h26v34H17Z',
    dark: 'M22 8h10v5H22Z',
    lines: 'M22 19h16M22 25h16M22 31h9',
  },
];

type Photo = (typeof photos)[number];

const PhotoTile = ({ photo, onRemove }: { photo: Photo; onRemove: () => void }) => (
  <li className="group relative flex h-17 items-center justify-center rounded-lg bg-muted">
    <svg
      aria-label={photo.name}
      className="h-10 w-15 text-foreground"
      fill="currentColor"
      role="img"
      viewBox="0 0 60 40"
    >
      <path d={photo.pale} opacity=".16" />
      <path d={photo.dark} opacity=".2" />
      <path d={photo.lines} fill="none" opacity=".48" stroke="currentColor" />
    </svg>
    <Button
      aria-label={`Remove ${photo.name}`}
      className="absolute end-1 top-1 pointer-coarse:opacity-100 opacity-0 focus-visible:opacity-100 group-hover:opacity-100"
      onClick={onRemove}
      size="icon-xs"
      variant="outline"
    >
      <XIcon aria-hidden="true" />
    </Button>
  </li>
);

const AddTile = ({ onAdd }: { onAdd: () => void }) => (
  <li>
    <Button
      aria-label="Add a photo"
      className="h-17 w-full border-dashed font-normal text-xs sm:h-17 sm:text-xs *:data-[slot=button-label]:flex-col *:data-[slot=button-label]:gap-1"
      onClick={onAdd}
      variant="ghost"
    >
      <CameraIcon aria-hidden="true" />
      Add
    </Button>
  </li>
);

const PhotoList = ({
  taken,
  onChange,
}: {
  taken: Photo[];
  onChange: (photos: Photo[]) => void;
}) => {
  const next = photos.find((photo) => !taken.includes(photo));

  return (
    <ul aria-label="Photos" className="grid grid-cols-3 gap-2">
      {taken.map((photo) => (
        <PhotoTile
          key={photo.name}
          onRemove={() => onChange(taken.filter((other) => other !== photo))}
          photo={photo}
        />
      ))}
      {next === undefined ? null : <AddTile onAdd={() => onChange([...taken, next])} />}
    </ul>
  );
};

export function Textarea10() {
  const [text, setText] = useState(
    'One corner is crushed and the tape is open. Two power cable sets are missing.'
  );
  const [taken, setTaken] = useState(photos.slice(0, 2));

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle id="what-is-broken">What is broken?</CardTitle>
        <CardAction className="text-muted-foreground text-sm">PO-48205</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Textarea
          aria-labelledby="what-is-broken"
          onChange={(event) => setText(event.target.value)}
          value={text}
        />
        <PhotoList onChange={setTaken} taken={taken} />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {taken.length} {taken.length === 1 ? 'photo' : 'photos'}
        </CardDescription>
        <Button disabled={text.trim() === ''}>Send report</Button>
      </CardFooter>
    </Card>
  );
}
