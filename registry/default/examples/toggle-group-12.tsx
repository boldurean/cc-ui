'use client';

import { BoldIcon, ItalicIcon, ListIcon, StrikethroughIcon, UnderlineIcon } from 'lucide-react';
import { useId, useState } from 'react';
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupSeparator,
} from '@/registry/default/ui/toggle-group';

const styles = [
  { id: 'bold', name: 'Bold', Icon: BoldIcon },
  { id: 'italic', name: 'Italic', Icon: ItalicIcon },
  { id: 'underline', name: 'Underline', Icon: UnderlineIcon },
  { id: 'strike', name: 'Strikethrough', Icon: StrikethroughIcon },
];

const looks: Record<string, string> = {
  bold: 'font-bold',
  italic: 'italic',
  underline: 'underline',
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

  return (
    <div className="grid w-full max-w-82 gap-1.5">
      <p className="font-medium text-sm" id={id}>
        Note for the engineer
      </p>
      <div className="rounded-xl border border-input bg-background">
        <ToggleGroup
          aria-label="Style of the marked text"
          className="w-full border-b p-1.5"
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
          <ToggleGroupSeparator className="mx-1.5 my-1.5" />
          <ToggleGroupItem aria-label="List" value="list">
            <ListIcon aria-hidden="true" />
          </ToggleGroupItem>
        </ToggleGroup>
        <ul
          aria-labelledby={id}
          className={`grid min-h-38 content-start gap-0.5 px-4 pt-3.5 pb-4 text-sm ${picked.includes('list') ? 'list-disc ps-8' : ''}`}
        >
          <li>Omar, please use gate 2 in Dublin.</li>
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
