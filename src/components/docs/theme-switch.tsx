import { getRouteApi } from '@tanstack/react-router';
import { type ReactNode, useState } from 'react';
import { useThemeChoice } from '@/components/docs/providers';
import { toTheme, type Theme } from '@/lib/preferences';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

const rootApi = getRouteApi('__root__');

const icon = (children: ReactNode) => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

// Owner's pick, 10 December 2026 (Paper "Theme switch · R1" A): three icons, System first.
const choices: { value: Theme; label: string; glyph: ReactNode }[] = [
  {
    value: 'system',
    label: 'Match the device',
    glyph: icon(
      <>
        <rect x="1.75" y="2.5" width="12.5" height="8.5" rx="1.5" />
        <path d="M5.5 13.75h5M8 11v2.75" />
      </>
    ),
  },
  {
    value: 'light',
    label: 'Light',
    glyph: icon(
      <>
        <circle cx="8" cy="8" r="2.75" />
        <path d="M8 1.5v1.25M8 13.25v1.25M1.5 8h1.25M13.25 8h1.25M3.4 3.4l.9.9M11.7 11.7l.9.9M3.4 12.6l.9-.9M11.7 4.3l.9-.9" />
      </>
    ),
  },
  {
    value: 'dark',
    label: 'Dark',
    glyph: icon(<path d="M13.5 9.6A5.5 5.5 0 0 1 6.4 2.5a5.5 5.5 0 1 0 7.1 7.1Z" />),
  },
];

// System, Light or Dark. The thumb moves at once and stays: the cookie and the page data catch up in
// the background. With useOptimistic it fell back to the old theme for a moment, between the end of
// the save and the new page data. If the save fails, the thumb returns to the saved theme.
export const ThemeSwitch = () => {
  const { theme } = rootApi.useLoaderData();
  const [chosen, setChosen] = useState<Theme>();
  const choose = useThemeChoice();

  const pick = (value: unknown) => {
    const next = toTheme(value);
    setChosen(next);
    choose(next).catch(() => setChosen(undefined));
  };

  return (
    <SegmentedControl
      aria-label="Theme"
      size="sm"
      render={<RadioGroupPrimitive value={chosen ?? theme} onValueChange={pick} />}
    >
      {choices.map(({ value, label, glyph }) => (
        <Tooltip key={value}>
          <TooltipTrigger
            render={
              <SegmentedControlItem
                aria-label={label}
                className="w-7 px-0"
                render={<RadioPrimitive.Root value={value} />}
              />
            }
          >
            {glyph}
          </TooltipTrigger>
          <TooltipPopup>{label}</TooltipPopup>
        </Tooltip>
      ))}
    </SegmentedControl>
  );
};
