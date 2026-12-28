'use client';

import { EllipsisIcon } from 'lucide-react';
import { useState } from 'react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from '@/registry/default/ui/alert-dialog';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from '@/registry/default/ui/menu';

const devices = [
  { name: 'Core switch', place: 'top-3 h-1.5' },
  { name: 'Rack server, 1U', place: 'top-9 h-1.5' },
  { name: 'Rack server, 2U', place: 'top-12 h-3' },
  { name: 'GPU server, 4U', place: 'top-18 h-6' },
];

const looks = {
  inUse: 'border-foreground/24 bg-background',
  atRisk: 'border-destructive/56 bg-destructive/16',
  wiped: 'border-foreground/24 border-dashed',
};

const RackDrawing = ({ look }: { look: keyof typeof looks }) => (
  <div aria-hidden="true" className="relative h-66 w-18 shrink-0 rounded-md border bg-muted">
    {devices.map(({ name, place }) => (
      <span
        className={`absolute inset-x-1.5 rounded-xs border transition-colors duration-100 ${place} ${looks[look]}`}
        key={name}
      />
    ))}
  </div>
);

type RackMenuProps = {
  nextHall: string;
  wiped: boolean;
  onMove: () => void;
  onWarn: (atRisk: boolean) => void;
  onWipe: () => void;
};

const words = { copied: 'Copied', failed: 'Not copied', idle: 'Copy the rack ID' };

const CopyItem = () => {
  const { copy, state } = useCopy();
  return (
    <MenuItem closeOnClick={false} onClick={() => copy('C4')}>
      <span aria-live="polite">{words[state]}</span>
    </MenuItem>
  );
};

const RackMenu = ({ nextHall, wiped, onMove, onWarn, onWipe }: RackMenuProps) => (
  <Menu onOpenChange={() => onWarn(false)}>
    <MenuTrigger
      render={<Button aria-label="Actions for rack C4" size="icon-sm" variant="ghost" />}
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="w-44">
      <MenuItem>Open the rack plan</MenuItem>
      <CopyItem />
      <MenuItem onClick={onMove}>Move to {nextHall}</MenuItem>
      <MenuSeparator />
      <MenuItem
        className="flex-col items-start gap-0 py-1.5"
        disabled={wiped}
        onBlur={() => onWarn(false)}
        onClick={onWipe}
        onFocus={() => onWarn(true)}
        variant="destructive"
      >
        <span className="leading-5">Wipe 4 devices…</span>
        <span className="text-muted-foreground text-xs leading-4">Cannot be undone</span>
      </MenuItem>
    </MenuPopup>
  </Menu>
);

type WipeDialogProps = { open: boolean; onOpen: (open: boolean) => void; onWipe: () => void };

const WipeDialog = ({ open, onOpen, onWipe }: WipeDialogProps) => (
  <AlertDialog onOpenChange={onOpen} open={open}>
    <AlertDialogPopup className="sm:max-w-sm">
      <AlertDialogHeader>
        <AlertDialogTitle>Wipe 4 devices?</AlertDialogTitle>
        <AlertDialogDescription>
          The core switch and the three servers in rack C4 lose all their data. This cannot be
          undone.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
        <AlertDialogClose onClick={onWipe} render={<Button variant="destructive" />}>
          Wipe devices
        </AlertDialogClose>
      </AlertDialogFooter>
    </AlertDialogPopup>
  </AlertDialog>
);

const Fact = ({ name, value }: { name: string; value: string }) => (
  <div>
    <dt className="text-muted-foreground text-xs leading-4">{name}</dt>
    <dd className="font-medium text-sm leading-5">{value}</dd>
  </div>
);

export function Menu23() {
  const [hall, setHall] = useState('Hall 2');
  const [wiped, setWiped] = useState(false);
  const [warned, setWarned] = useState(false);
  const [asking, setAsking] = useState(false);
  const nextHall = hall === 'Hall 2' ? 'Hall 1' : 'Hall 2';
  const data = wiped ? 'wiped' : 'inUse';

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle>Rack C4</FrameTitle>
        <RackMenu
          nextHall={nextHall}
          onMove={() => setHall(nextHall)}
          onWarn={setWarned}
          onWipe={() => setAsking(true)}
          wiped={wiped}
        />
      </FrameHeader>
      <FramePanel className="flex items-end gap-8 p-4 @max-2xs:gap-5">
        <RackDrawing look={!wiped && (warned || asking) ? 'atRisk' : data} />
        <dl aria-live="polite" className="flex min-w-0 flex-1 flex-col gap-3.5">
          <Fact name="Place" value={hall} />
          <Fact name="In the rack" value={wiped ? '4 devices, wiped' : '4 devices'} />
          <Fact name="Free space" value="34 of 42 units" />
        </dl>
      </FramePanel>
      <WipeDialog onOpen={setAsking} onWipe={() => setWiped(true)} open={asking} />
    </Frame>
  );
}
