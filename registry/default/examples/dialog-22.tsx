'use client';

import { type ReactNode, useState } from 'react';
import { bringIntoView } from '@/registry/default/lib/focus';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Switch } from '@/registry/default/ui/switch';
import { TabsPrimitive } from '@/registry/default/ui/tabs';

const firstSettings = {
  date: '15 Dec 2026',
  time: '14:20',
  week: 'Monday',
  number: '1,140.50',
  on: ['Late deliveries', 'Low stock', 'Dublin'],
};

type Settings = typeof firstSettings;
type PartProps = { settings: Settings; onChange: (changes: Partial<Settings>) => void };
type RowProps = { name: string; children: ReactNode };
type ChoiceProps = {
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
};

const Row = ({ name, children }: RowProps) => (
  <div className="flex min-h-13 items-center justify-between gap-4 border-t text-sm first:border-t-0">
    <p>{name}</p>
    {children}
  </div>
);

const Pick = ({ name, options, value, onChange }: ChoiceProps) => (
  <Row name={name}>
    <Select onValueChange={(next) => onChange(next ?? value)} value={value}>
      <SelectTrigger aria-label={name} className="w-42">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Row>
);

const OneOfTwo = ({ name, options, value, onChange }: ChoiceProps) => (
  <Row name={name}>
    <SegmentedControl
      aria-label={name}
      className="w-42"
      render={
        <RadioGroupPrimitive onValueChange={(next) => onChange(String(next))} value={value} />
      }
    >
      {options.map((option) => (
        <SegmentedControlItem
          className="flex-1"
          key={option}
          render={<RadioPrimitive.Root value={option} />}
        >
          {option}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  </Row>
);

const weeks: Record<string, string> = {
  Monday: 'A week runs from Monday to Sunday',
  Sunday: 'A week runs from Sunday to Saturday',
};

const DatesAndNumbers = ({ settings, onChange }: PartProps) => {
  const { date, time, week, number } = settings;

  return (
    <>
      <Pick
        name="Date"
        onChange={(next) => onChange({ date: next })}
        options={['15 Dec 2026', '15/12/2026', '2026-12-15', 'Dec 15, 2026']}
        value={date}
      />
      <OneOfTwo
        name="Time"
        onChange={(next) => onChange({ time: next })}
        options={['14:20', '2:20 pm']}
        value={time}
      />
      <OneOfTwo
        name="Week starts on"
        onChange={(next) => onChange({ week: next })}
        options={['Monday', 'Sunday']}
        value={week}
      />
      <Pick
        name="Numbers"
        onChange={(next) => onChange({ number: next })}
        options={['1,140.50', '1.140,50', '1 140,50']}
        value={number}
      />
      <output className="mt-3 block rounded-lg bg-muted px-4 py-3 text-muted-foreground text-xs">
        You will see
        <span className="mt-0.5 block font-medium text-foreground text-sm">
          Paid €{number} on {date} at {time}
        </span>
        <span className="mt-0.5 block">{weeks[week]}</span>
      </output>
    </>
  );
};

const Fact = ({ name, children }: RowProps) => (
  <Row name={name}>
    <p className="min-w-0 truncate text-muted-foreground">{children}</p>
  </Row>
);

const Profile = () => (
  <>
    <Fact name="Name">Vasilii Boldurean</Fact>
    <Fact name="Email">vasilii@example.com</Fact>
    <Fact name="Role">Site lead</Fact>
  </>
);

const Password = () => (
  <>
    <Fact name="Last changed">2 November 2026</Fact>
    <Fact name="Code by phone">On</Fact>
  </>
);

const Switches = ({ names, settings, onChange }: PartProps & { names: string[] }) => {
  const { on } = settings;

  return names.map((name) => (
    <Row key={name} name={name}>
      <Switch
        aria-label={name}
        checked={on.includes(name)}
        onCheckedChange={(checked) =>
          onChange({ on: checked ? [...on, name] : on.filter((other) => other !== name) })
        }
      />
    </Row>
  ));
};

const Notices = (props: PartProps) => (
  <Switches names={['Late deliveries', 'Low stock', 'New orders']} {...props} />
);

const Sites = (props: PartProps) => <Switches names={['Dublin', 'Cork']} {...props} />;

const sections = {
  profile: { name: 'Profile', title: 'Who are you?', Part: Profile },
  look: {
    name: 'Dates and numbers',
    title: 'How should dates and numbers look?',
    Part: DatesAndNumbers,
  },
  notices: {
    name: 'Notices',
    title: 'What do you want to hear about?',
    Part: Notices,
  },
  sites: {
    name: 'Sites and racks',
    title: 'Which sites do you look after?',
    Part: Sites,
  },
  password: { name: 'Password', title: 'How do you sign in?', Part: Password },
};

type Section = keyof typeof sections;

// The gray of the frame goes on behind the list, so the sheet next to it stays white.
const SectionList = () => (
  <div className="sm:w-43 sm:shrink-0 sm:p-1">
    <p className="px-6 pt-4 pb-2 font-medium text-sm sm:px-3 sm:pt-5 sm:pb-3.5">Settings</p>
    <TabsPrimitive.List
      aria-label="Settings"
      className="flex gap-0.5 max-sm:scroll-px-3 max-sm:overflow-x-auto max-sm:px-3 max-sm:pt-1 max-sm:pb-3 sm:flex-col"
      onFocus={bringIntoView}
    >
      {Object.entries(sections).map(([id, { name }]) => (
        <TabsPrimitive.Tab
          className="flex h-9 shrink-0 cursor-pointer items-center rounded-lg px-3 text-muted-foreground text-sm outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-active:bg-foreground/8 data-active:font-medium data-active:text-foreground sm:h-8"
          key={id}
          value={id}
        >
          {name}
        </TabsPrimitive.Tab>
      ))}
    </TabsPrimitive.List>
  </div>
);

type SettingsFormProps = PartProps & { onDrop: () => void; onSave: () => void };

const SettingsForm = ({ settings, onChange, onDrop, onSave }: SettingsFormProps) => {
  const [section, setSection] = useState<Section>('look');
  const { title, Part } = sections[section];

  return (
    <>
      <TabsPrimitive.Root
        className="flex min-h-0 rounded-t-(--dialog-corner) bg-(--dialog-frame) p-(--dialog-ring) max-sm:flex-col"
        onValueChange={(next) => setSection(next as Section)}
        orientation="vertical"
        value={section}
      >
        <SectionList />
        <div className="flex min-h-0 min-w-0 flex-1 flex-col rounded-[calc(var(--radius-2xl)-5px)] bg-popover sm:min-h-95">
          <DialogHeader>
            <DialogTitle className="max-sm:leading-tight">{title}</DialogTitle>
          </DialogHeader>
          <DialogPanel>
            <TabsPrimitive.Panel className="outline-none data-ending-style:hidden" value={section}>
              <Part onChange={onChange} settings={settings} />
            </TabsPrimitive.Panel>
          </DialogPanel>
        </div>
      </TabsPrimitive.Root>
      <DialogFooter>
        <DialogClose onClick={onDrop} render={<Button variant="outline" />}>
          Keep as it was
        </DialogClose>
        <DialogClose onClick={onSave} render={<Button />}>
          Save changes
        </DialogClose>
      </DialogFooter>
    </>
  );
};

export function Dialog22() {
  const [saved, setSaved] = useState(firstSettings);
  // The draft lives outside the popup, so it is still there after a press outside.
  const [draft, setDraft] = useState(saved);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Settings…</DialogTrigger>
      <DialogPopup className="sm:max-w-150" showCloseButton={false}>
        <SettingsForm
          onChange={(changes) => setDraft((current) => ({ ...current, ...changes }))}
          onDrop={() => setDraft(saved)}
          onSave={() => setSaved(draft)}
          settings={draft}
        />
      </DialogPopup>
    </Dialog>
  );
}
