'use client';

import { CableIcon, DownloadIcon, HardDriveIcon, PlugIcon, ServerIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

const parts = [
  { name: 'Patch cable, 3 m', pieces: 340, Icon: CableIcon },
  { name: 'Fiber cable, 3 m', pieces: 96, Icon: CableIcon },
  { name: 'Rail kit, 2U', pieces: 12, Icon: ServerIcon },
  { name: 'Power cable set', pieces: 40, Icon: PlugIcon },
  { name: 'SSD, 960 GB', pieces: 18, Icon: HardDriveIcon },
];

const files = [
  { type: 'XLSX', name: 'Spreadsheet', note: 'Counts and sums', size: '84 KB' },
  { type: 'CSV', name: 'Plain table', note: 'For other programs', size: '12 KB' },
  { type: 'PDF', name: 'Pages to print', note: 'A4, 6 pages', size: '1.3 MB' },
];

const ExportMenu = ({ onExport }: { onExport: (type: string) => void }) => (
  <Menu>
    <MenuTrigger render={<Button variant="outline" />}>
      <DownloadIcon aria-hidden="true" />
      Export
    </MenuTrigger>
    <MenuPopup align="end" className="w-64">
      {files.map(({ type, name, note, size }) => (
        <MenuItem className="gap-2.5 py-1.5" key={type} onClick={() => onExport(type)}>
          <span className="flex h-8 w-9 shrink-0 items-center justify-center rounded-md bg-muted font-semibold text-[.625rem] text-muted-foreground in-data-highlighted:bg-background">
            {type}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-medium text-sm leading-4.5">{name}</span>
            <span className="block text-muted-foreground text-xs leading-4">{note}</span>
          </span>
          <span className="text-muted-foreground text-sm tabular-nums">{size}</span>
        </MenuItem>
      ))}
    </MenuPopup>
  </Menu>
);

export function Menu15() {
  const [saved, setSaved] = useState<string | null>(null);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle>Stock count</FrameTitle>
        <ExportMenu onExport={setSaved} />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {parts.map(({ name, pieces, Icon }) => (
            <li
              className="flex h-12 items-center gap-3 border-t ps-3 pe-4 text-sm first:border-t-0"
              key={name}
            >
              <span
                aria-hidden="true"
                className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground"
              >
                <Icon className="size-4" />
              </span>
              <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
              <span className="tabular-nums">{pieces}</span>
            </li>
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {saved === null
            ? 'The first 5 of 214 parts'
            : `Saved as stock-count.${saved.toLowerCase()}`}
        </p>
      </FrameFooter>
    </Frame>
  );
}
