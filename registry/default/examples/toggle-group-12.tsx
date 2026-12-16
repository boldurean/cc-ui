'use client';

import {
  BoldIcon,
  ItalicIcon,
  ListIcon,
  ListOrderedIcon,
  StrikethroughIcon,
  UnderlineIcon,
} from 'lucide-react';
import { useId, useState } from 'react';
import { Separator } from '@/registry/default/ui/separator';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';

const styles = [
  { id: 'bold', name: 'Bold', Icon: BoldIcon },
  { id: 'italic', name: 'Italic', Icon: ItalicIcon },
  { id: 'underline', name: 'Underline', Icon: UnderlineIcon },
  { id: 'strike', name: 'Strikethrough', Icon: StrikethroughIcon },
];

const lists = [
  { id: 'bullets', name: 'Bullet list', Icon: ListIcon },
  { id: 'numbers', name: 'Numbered list', Icon: ListOrderedIcon },
];

const looks: Record<string, string> = {
  bold: 'font-bold',
  italic: 'italic',
  underline: 'underline',
};

const listLooks: Record<string, string> = {
  bullets: 'list-disc ps-8',
  numbers: 'list-decimal ps-8',
};

// The line through sits on its own element, so it can go together with an underline.
const MarkedText = ({ picked, children }: { picked: readonly string[]; children: string }) => (
  <mark className={`bg-info/24 text-inherit ${picked.map((id) => looks[id] ?? '').join(' ')}`}>
    <span className={picked.includes('strike') ? 'line-through' : undefined}>{children}</span>
  </mark>
);

export function ToggleGroup12() {
  const id = useId();
  const [picked, setPicked] = useState(['bold']);
  const [list, setList] = useState<string[]>([]);

  return (
    <div className="grid w-full max-w-82 gap-1.5">
      <p className="font-medium text-sm" id={id}>
        Note for the engineer
      </p>
      <div className="rounded-xl border border-input bg-background">
        <div className="flex gap-0.5 border-b p-1.5">
          <ToggleGroup
            aria-label="Style of the marked text"
            multiple
            onValueChange={setPicked}
            size="sm"
            value={picked}
          >
            {styles.map(({ id: style, name, Icon }) => (
              <ToggleGroupItem aria-label={name} key={style} value={style}>
                <Icon aria-hidden="true" />
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Separator className="mx-1.5 my-1.5 bg-input" orientation="vertical" />
          <ToggleGroup aria-label="List" onValueChange={setList} size="sm" value={list}>
            {lists.map(({ id: kind, name, Icon }) => (
              <ToggleGroupItem aria-label={name} key={kind} value={kind}>
                <Icon aria-hidden="true" />
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <ul
          aria-labelledby={id}
          className={`grid min-h-38 content-start gap-0.5 px-4 pt-3.5 pb-4 text-sm ${listLooks[list.at(0) ?? ''] ?? ''}`}
        >
          <li>Tim, please use gate 2 in Dublin.</li>
          <li>
            <MarkedText picked={picked}>The lift is broken.</MarkedText> Bring a second person.
          </li>
          <li>Call Vasilii when you are at the door.</li>
        </ul>
      </div>
      <p className="text-muted-foreground text-xs">Printed on PO-48213</p>
    </div>
  );
}
