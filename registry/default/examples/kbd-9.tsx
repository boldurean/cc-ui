'use client';

import { useState, useSyncExternalStore } from 'react';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const systems = {
  mac: { name: 'Mac', fact: 'is a Mac' },
  windows: { name: 'Windows', fact: 'runs Windows' },
};

type System = keyof typeof systems;

const shortcuts: ({ name: string } & Record<System, string[]>)[] = [
  { name: 'Save the rack plan', mac: ['⌘', 'S'], windows: ['Ctrl', 'S'] },
  { name: 'Undo the last move', mac: ['⌘', 'Z'], windows: ['Ctrl', 'Z'] },
  { name: 'Copy a rack', mac: ['⇧', '⌘', 'D'], windows: ['Ctrl', 'Shift', 'D'] },
  { name: 'Zoom to one rack', mac: ['⌥', 'Enter'], windows: ['Alt', 'Enter'] },
];

// The system never changes while the page is open, so there is nothing to listen to.
const listen = () => () => undefined;

const readSystem = (): System | null => {
  if (/^mac/i.test(navigator.platform)) return 'mac';
  return /^win/i.test(navigator.platform) ? 'windows' : null;
};

// The server can't know the system, so the page starts with Windows and corrects itself.
const useSystem = () => useSyncExternalStore(listen, readSystem, (): System => 'windows');

const noteFor = (system: System | null, shown: System) => {
  if (system === null) return 'Pick the keyboard you use';
  const { fact } = systems[system];
  return system === shown ? `Picked for you, this computer ${fact}` : `This computer ${fact}`;
};

const SystemSwitch = ({ shown, onPick }: { shown: System; onPick: (system: System) => void }) => (
  <SegmentedControl
    aria-label="Keyboard"
    render={
      <RadioGroupPrimitive onValueChange={(value) => onPick(value as System)} value={shown} />
    }
    size="sm"
  >
    {Object.entries(systems).map(([id, { name }]) => (
      <SegmentedControlItem key={id} render={<RadioPrimitive.Root value={id} />}>
        {name}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

export function Kbd9() {
  const system = useSystem();
  const [picked, setPicked] = useState<System | null>(null);
  const shown = picked ?? system ?? 'windows';

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="min-h-12 flex-row items-center justify-between gap-x-4 gap-y-2 py-2 ps-4 pe-2 @max-xs:flex-col @max-xs:items-start">
        <FrameTitle>Keys for the rack plan</FrameTitle>
        <SystemSwitch onPick={setPicked} shown={shown} />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <dl>
          {shortcuts.map(({ name, [shown]: keys }) => (
            <div
              className="flex min-h-11 items-center justify-between gap-4 border-t px-4 py-2 text-sm leading-5 first:border-t-0"
              key={name}
            >
              <dt className="font-medium">{name}</dt>
              <dd className="shrink-0">
                <KbdGroup>
                  {keys.map((key) => (
                    <Kbd key={key}>{key}</Kbd>
                  ))}
                </KbdGroup>
              </dd>
            </div>
          ))}
        </dl>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {noteFor(system, shown)}
        </p>
      </FrameFooter>
    </Frame>
  );
}
