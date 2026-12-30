import { slugOf } from '@/lib/shared';

export type Pattern = {
  slug: string;
  name: string;
  job: string;
  parts: readonly string[];
};

export const patterns: readonly Pattern[] = [
  {
    slug: 'navigation',
    name: 'Navigation',
    job: 'People want to know where they are, and how to get back.',
    parts: ['Sidebar', 'Breadcrumb', 'Tabs', 'Pagination', 'Navigation menu', 'Segmented control'],
  },
  {
    slug: 'search-and-filters',
    name: 'Search and filters',
    job: 'People look for one thing among many.',
    parts: ['Command', 'Input group', 'Data table', 'Badge', 'Select'],
  },
  {
    slug: 'choosing',
    name: 'Choosing',
    job: 'People pick an answer.',
    parts: [
      'Radio group',
      'Select',
      'Combobox',
      'Autocomplete',
      'Checkbox',
      'Checkbox group',
      'Switch',
      'Number field',
      'Slider',
      'Listbox',
      'Menu',
    ],
  },
  {
    slug: 'forms',
    name: 'Forms',
    job: 'People answer several questions and send them.',
    parts: ['Form', 'Field', 'Fieldset', 'Input', 'Textarea', 'Stepper', 'Button'],
  },
  {
    slug: 'saving',
    name: 'Saving',
    job: 'People change something and want to keep it.',
    parts: ['Switch', 'Form', 'Button', 'Alert dialog', 'Text editor'],
  },
  {
    slug: 'deleting',
    name: 'Deleting',
    job: 'People take something away.',
    parts: ['Menu', 'Context menu', 'Button', 'Alert dialog', 'Field', 'Toast'],
  },
  {
    slug: 'loading',
    name: 'Loading',
    job: 'People wait for something.',
    parts: ['Skeleton', 'Spinner', 'Progress', 'Paper Loader', 'Button'],
  },
  {
    slug: 'empty-states',
    name: 'Empty states',
    job: 'There is nothing to show.',
    parts: ['Empty', 'Button', 'Data table', 'Combobox', 'Command'],
  },
  {
    slug: 'errors',
    name: 'Errors',
    job: 'Something is wrong, and people have to mend it.',
    parts: ['Field', 'Form', 'Alert', 'Button'],
  },
  {
    slug: 'messages',
    name: 'Messages',
    job: 'The app has something to say.',
    parts: ['Toast', 'Alert', 'Alert dialog', 'Badge'],
  },
  {
    slug: 'dialogs-and-sheets',
    name: 'Dialogs and sheets',
    job: 'A task opens on top of the page.',
    parts: ['Popover', 'Dialog', 'Sheet', 'Drawer', 'Alert dialog', 'Tooltip', 'Preview card'],
  },
];

export const controls = [
  'Autocomplete',
  'Button',
  'Calendar',
  'Checkbox',
  'Combobox',
  'Group',
  'Input',
  'Input group',
  'Listbox',
  'Menu',
  'Number field',
  'OTP field',
  'Password field',
  'Radio group',
  'Segmented control',
  'Select',
  'Slider',
  'Switch',
  'Tabs',
  'Textarea',
  'Time field',
  'Toggle',
  'Toggle group',
  'Toolbar',
];

export const isControl = (component: string) =>
  controls.some((control) => slugOf(control) === component);

export const patternAt = (slug: string) => patterns.find((pattern) => pattern.slug === slug);

export const patternsWith = (component: string) =>
  patterns.filter(({ parts }) => parts.some((part) => slugOf(part) === component));
