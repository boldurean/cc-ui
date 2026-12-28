'use client';

import { EllipsisIcon } from 'lucide-react';
import { useState } from 'react';
import { writeToClipboard } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/default/ui/menu';

const part = { name: 'Patch cable, 3 m', number: 'PC-204' };

const Keys = ({ keys }: { keys: string[] }) => (
  <KbdGroup className="ms-auto">
    {keys.map((key) => (
      <Kbd className="border bg-background" key={key}>
        {key}
      </Kbd>
    ))}
  </KbdGroup>
);

const PartMenu = ({ onAnswer }: { onAnswer: (answer: string) => void }) => {
  const copy = async () => {
    const worked = await writeToClipboard(part.number);
    onAnswer(worked ? 'number copied' : 'number not copied');
  };

  return (
    <Menu>
      <MenuTrigger
        render={<Button aria-label={`Actions for ${part.name}`} size="icon-sm" variant="ghost" />}
      >
        <EllipsisIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end" className="w-65">
        <MenuItem onClick={() => onAnswer('count started')}>
          Count now
          <Keys keys={['C']} />
        </MenuItem>
        <MenuItem onClick={() => onAnswer('label sent to the printer')}>
          Print a label
          <Keys keys={['L']} />
        </MenuItem>
        <MenuItem onClick={copy}>
          Copy the number
          <Keys keys={['⌘', 'C']} />
        </MenuItem>
        <MenuItem>
          Move to another site
          <Keys keys={['M']} />
        </MenuItem>
        <MenuItem>
          Edit
          <Keys keys={['E']} />
        </MenuItem>
        <MenuSeparator />
        <MenuItem variant="destructive">
          Delete…
          <Keys keys={['Delete']} />
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
};

export function Kbd2() {
  const [answer, setAnswer] = useState('340 in stock');

  return (
    <div className="flex w-full max-w-82 items-center gap-3 rounded-2xl border bg-background py-3 ps-4 pe-3 shadow-xs/5">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-sm leading-5">{part.name}</p>
        <p aria-live="polite" className="truncate text-muted-foreground text-xs leading-4">
          {part.number} · {answer}
        </p>
      </div>
      <PartMenu onAnswer={setAnswer} />
    </div>
  );
}
