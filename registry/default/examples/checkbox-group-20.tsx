'use client';

import { useState } from 'react';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const sites = ['Dublin', 'Leeds', 'Bristol', 'Cork'];
const parts = ['SSD', 'Rail kit', 'Patch cable', 'Power cable', 'Dock'];

const keyOf = (site: string, part: string) => `${site}: ${part}`;

const firstKept = [
  'Dublin: SSD',
  'Dublin: Rail kit',
  'Dublin: Patch cable',
  'Dublin: Power cable',
  'Leeds: SSD',
  'Leeds: Patch cable',
  'Leeds: Dock',
  'Bristol: Patch cable',
  'Bristol: Power cable',
  'Cork: SSD',
  'Cork: Patch cable',
];

// The table gives its last column more room at the end. Here all four sites are equally wide.
const siteLook =
  'h-10 px-1 py-0 text-center has-[[role=checkbox]]:w-11 in-data-[slot=frame]:last:pe-1 last:has-[[role=checkbox]]:ps-1';

type PartRowProps = { part: string; current: string; onTouch: (site: string) => void };

const PartRow = ({ part, current, onTouch }: PartRowProps) => (
  <TableRow>
    <TableCell className="h-10 py-0 pe-1 font-medium leading-4 @max-xs:whitespace-normal">
      {part}
    </TableCell>
    {sites.map((site) => (
      <TableCell className={`${siteLook} ${site === current ? 'bg-primary/4' : ''}`} key={site}>
        <Checkbox
          aria-label={`Keep ${part} in ${site}`}
          className="align-middle"
          onCheckedChange={() => onTouch(site)}
          value={keyOf(site, part)}
        />
      </TableCell>
    ))}
  </TableRow>
);

export function CheckboxGroup20() {
  const [kept, setKept] = useState(firstKept);
  const [current, setCurrent] = useState('Cork');
  const count = parts.filter((part) => kept.includes(keyOf(current, part))).length;

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 justify-center px-4 py-0">
        <FrameTitle id="spare-parts">Spare parts</FrameTitle>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <CheckboxGroup
          aria-labelledby="spare-parts"
          className="items-stretch gap-0"
          onValueChange={setKept}
          value={kept}
        >
          <Table aria-labelledby="spare-parts">
            <TableHeader>
              <TableRow>
                <TableHead>
                  <span className="sr-only">Part</span>
                </TableHead>
                {sites.map((site) => (
                  <TableHead
                    className={`${siteLook} w-11 text-xs ${site === current ? 'bg-primary/4 text-foreground' : ''}`}
                    key={site}
                  >
                    {site}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {parts.map((part) => (
                <PartRow current={current} key={part} onTouch={setCurrent} part={part} />
              ))}
            </TableBody>
          </Table>
        </CheckboxGroup>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p aria-live="polite" className="text-muted-foreground text-sm leading-5 tabular-nums">
          {current} keeps {count} of {parts.length} parts
        </p>
      </FrameFooter>
    </Frame>
  );
}
