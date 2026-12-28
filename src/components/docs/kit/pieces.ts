export type Piece = { component: string; example: string; tip: string };
export type Column = { wide?: boolean; pieces: readonly Piece[] };
export type Row = readonly Column[];
export type PieceGroup = { title: string; about: string; rows: readonly Row[] };

const piece = (component: string, example: string, tip: string): Piece => ({
  component,
  example,
  tip,
});
const column = (...pieces: readonly Piece[]): Column => ({ pieces });
const wide = (...pieces: readonly Piece[]): Column => ({ pieces, wide: true });

const act: readonly Row[] = [
  [
    column(
      piece('Button', 'button-58', 'Press one after the other'),
      piece('Command', 'command-13', 'Type late, then press Enter')
    ),
    column(
      piece('Menu', 'menu-13', 'Open Actions'),
      piece('Context menu', 'context-menu-17', 'Right-click the serial number')
    ),
    column(
      piece('Toggle', 'toggle-9', 'Star a rack'),
      piece('Group', 'group-17', 'Go to the next day')
    ),
  ],
  [
    wide(piece('Toolbar', 'toolbar-5', 'Press B, change the list, then undo')),
    column(piece('Toggle group', 'toggle-group-15', 'Pick a size')),
  ],
];

const fillIn: readonly Row[] = [
  [
    column(
      piece('Input', 'input-15', 'Type, and watch the label'),
      piece('Number field', 'number-field-12', 'Load more pallets'),
      piece('Time field', 'time-field-5', 'Move the end'),
      piece('Calendar', 'calendar-1', 'Pick a day'),
      piece('Fieldset', 'fieldset-4', 'Tick the box, the fields wake up')
    ),
    column(
      piece('Field', 'field-21', 'Add the three missing characters'),
      piece('Password field', 'password-field-11', 'Make one up'),
      piece('File upload', 'file-upload-1', 'Drop a file here'),
      piece('Label', 'label-2', 'Press the words, or the small i'),
      piece('Form', 'form-13', 'Change a number, then undo it')
    ),
    column(
      piece('Text editor', 'text-editor-15', 'Tick a job, or add one'),
      piece('Textarea', 'textarea-8', 'Write a longer note'),
      piece('Date picker', 'date-picker-5', 'Pick another day'),
      piece('Slider', 'slider-28', 'Drag it to more days'),
      piece('Input group', 'input-group-23', 'Clear the search'),
      piece('OTP field', 'otp-field-23', 'Type 3862')
    ),
  ],
];

const choose: readonly Row[] = [
  [
    column(
      piece('Select', 'select-24', 'Set another state'),
      piece('Combobox', 'combobox-24', 'Type cable'),
      piece('Checkbox group', 'checkbox-group-11', 'Add a day'),
      piece('Segmented control', 'segmented-control-1', 'Day, week or month')
    ),
    column(
      piece('Listbox', 'listbox-12', 'Pick a line, read what happened'),
      piece('Autocomplete', 'autocomplete-17', 'Type n'),
      piece('Switch', 'switch-8', 'Turn on the emails')
    ),
    column(
      piece('Radio group', 'radio-group-12', 'Pick another way'),
      piece('Checkbox', 'checkbox-14', 'Tick the last one')
    ),
  ],
];

const openOverThePage: readonly Row[] = [
  [
    column(
      piece('Dialog', 'dialog-12', 'Pick a day and a time'),
      piece('Alert dialog', 'alert-dialog-10', 'It asks before anything is lost'),
      piece('Sheet', 'sheet-7', 'Set a filter, watch the count'),
      piece('Drawer', 'drawer-28', 'Read the notices')
    ),
    column(
      piece('Image viewer', 'image-viewer-4', 'Open a photo'),
      piece('Popover', 'popover-8', 'Press a number to change it')
    ),
    column(
      piece('Tooltip', 'tooltip-8', 'Rest the pointer on a button'),
      piece('Preview card', 'preview-card-5', 'Rest the pointer on the order')
    ),
  ],
];

const tell: readonly Row[] = [
  [
    column(
      piece('Toast', 'toast-14', 'Take a line out'),
      piece('Paper Loader', 'loader-6', 'It moves while people wait')
    ),
    column(
      piece('Progress', 'progress-5', 'Try the broken photo again'),
      piece('Spinner', 'spinner-3', 'Change an amount')
    ),
    column(
      piece('Alert', 'alert-10', 'Press Count now'),
      piece('Meter', 'meter-7', 'How full it is, and until when')
    ),
  ],
  [
    wide(piece('Skeleton', 'skeleton-8', 'Load it again')),
    column(piece('Empty', 'empty-3', 'Clear the search')),
  ],
];

const show: readonly Row[] = [
  [
    wide(piece('Data table', 'data-table-5', 'Sort it, filter it')),
    column(piece('Tree', 'tree-1', 'Open Leeds')),
  ],
  [
    column(piece('Description list', 'description-list-10', 'Show all facts')),
    wide(piece('Table', 'table-11', 'Answer a request')),
  ],
  [
    column(
      piece('Card', 'card-10', 'Go from month to year'),
      piece('Timeline', 'timeline-13', 'Show the steps in between'),
      piece('Separator', 'separator-3', 'A thin line, here with a word in it'),
      piece('Avatar', 'avatar-19', 'Leave the crew')
    ),
    column(
      piece('Scroll area', 'scroll-area-6', 'Scroll to a free time'),
      piece('Accordion', 'accordion-6', 'Open another question'),
      piece('Kbd', 'kbd-5', 'Press the line at the bottom')
    ),
    column(
      piece('Badge', 'badge-16', 'One word says where an order is'),
      piece('Frame', 'frame-12', 'Add a file'),
      piece('Collapsible', 'collapsible-13', 'Fold the older steps away')
    ),
  ],
];

const findTheWay: readonly Row[] = [
  [
    column(
      piece('Sidebar', 'sidebar-3', 'Open Orders'),
      piece('Tabs', 'tabs-22', 'Go to Prices'),
      piece('Breadcrumb', 'breadcrumb-5', 'Go to another site')
    ),
    wide(
      piece('Navigation menu', 'navigation-menu-5', 'Open Stock'),
      piece('Resizable', 'resizable-5', 'Drag the line in the middle'),
      piece('Stepper', 'stepper-1', 'Press Continue'),
      piece('Pagination', 'pagination-8', 'Clear the search, then turn the page')
    ),
  ],
];

export const pieceGroups: readonly PieceGroup[] = [
  { title: 'Act', about: 'Start something, or pick what to do', rows: act },
  { title: 'Fill in', about: 'Write, count, upload', rows: fillIn },
  { title: 'Choose', about: 'One of a few, or some of many', rows: choose },
  { title: 'Open over the page', about: 'Press one to see it', rows: openOverThePage },
  { title: 'Tell', about: 'What happened, and how far it is', rows: tell },
  { title: 'Show', about: 'Lists, facts and files', rows: show },
  { title: 'Find the way', about: 'Move through an app', rows: findTheWay },
];

export const piecesIn = ({ rows }: PieceGroup) => rows.flat().flatMap(({ pieces }) => pieces);
