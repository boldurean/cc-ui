import { docsRoute } from '@/lib/shared';

export const otherNames: Record<string, readonly string[]> = {
  accordion: ['expansion panel', 'disclosure', 'FAQ'],
  agents: ['MCP', 'LLM', 'skill'],
  alert: ['banner', 'callout', 'notice', 'inline message'],
  'alert-dialog': ['confirmation', 'confirm dialog', 'modal'],
  autocomplete: ['typeahead', 'autosuggest', 'suggestions'],
  avatar: ['profile picture', 'user picture', 'initials'],
  badge: ['tag', 'chip', 'pill', 'status label'],
  'bar-chart': ['column chart'],
  breadcrumb: ['path', 'trail'],
  button: ['CTA', 'icon button'],
  calendar: ['month view', 'day picker'],
  'candlestick-chart': ['stock chart', 'OHLC'],
  card: ['tile', 'panel'],
  charts: ['graph', 'plot', 'diagram', 'data visualization'],
  checkbox: ['tick box'],
  collapsible: ['show more', 'disclosure', 'expander'],
  colors: ['palette', 'design tokens'],
  combobox: ['multi select', 'multiselect', 'searchable select', 'tag input', 'chips input'],
  command: ['command palette', 'command menu', 'quick search'],
  components: ['overview', 'all components', 'showcase', 'kitchen sink'],
  'context-menu': ['right click menu'],
  'data-table': ['data grid', 'sortable table'],
  'date-picker': ['date field', 'date range picker', 'datepicker'],
  'description-list': ['details list', 'key value list', 'properties'],
  dialog: ['modal', 'popup window'],
  'distribution-chart': ['histogram', 'box plot'],
  drawer: ['bottom sheet', 'flyout'],
  empty: ['empty state', 'no data', 'zero state', 'blank state'],
  field: ['form field', 'form control', 'error message'],
  fieldset: ['form group'],
  'file-upload': ['dropzone', 'uploader', 'attachments'],
  form: ['validation'],
  forms: ['TanStack Form', 'React Hook Form', 'form library', 'validation'],
  'gantt-chart': ['schedule', 'roadmap'],
  group: ['button group', 'split button'],
  'image-viewer': ['lightbox', 'gallery', 'photo viewer'],
  input: ['text field', 'text box', 'text input'],
  'input-group': ['prefix', 'suffix', 'addon'],
  installation: ['setup', 'get started', 'update', 'upgrade', 'new version'],
  kbd: ['keyboard shortcut', 'hotkey'],
  'line-chart': ['trend'],
  listbox: ['selection list'],
  map: ['choropleth'],
  menu: ['dropdown', 'dropdown menu', 'actions menu', 'overflow menu'],
  meter: ['gauge'],
  motion: ['animation', 'transition'],
  'navigation-menu': ['mega menu', 'navbar', 'top navigation'],
  network: ['node graph'],
  'number-field': ['number input', 'spinbutton', 'quantity'],
  'otp-field': ['one-time code', 'verification code', 'PIN input'],
  pagination: ['pager', 'paging'],
  'paper-loader': ['loading indicator', 'activity indicator'],
  'pie-chart': ['donut chart', 'doughnut chart'],
  popover: ['popup', 'flyout'],
  'preview-card': ['hover card', 'link preview'],
  progress: ['progress bar', 'loading bar'],
  'radar-chart': ['spider chart'],
  'radio-group': ['radio button', 'option button'],
  resizable: ['split pane', 'splitter'],
  sankey: ['flow diagram'],
  'scatter-chart': ['bubble chart'],
  'scroll-area': ['scrollbar'],
  'segmented-control': ['view switcher'],
  select: ['dropdown', 'dropdown list', 'picker'],
  separator: ['divider', 'rule'],
  sheet: ['side panel', 'slide-over', 'offcanvas'],
  sidebar: ['side navigation', 'sidenav', 'app shell'],
  skeleton: ['shimmer', 'loading placeholder'],
  slider: ['range input', 'range slider'],
  sparkline: ['mini chart'],
  spinner: ['loading indicator', 'activity indicator'],
  stepper: ['wizard', 'steps', 'multi-step form'],
  switch: ['toggle switch'],
  tabs: ['tab bar'],
  'text-editor': ['rich text editor', 'WYSIWYG', 'markdown editor'],
  textarea: ['multiline input', 'text area'],
  theming: ['brand color', 'custom theme'],
  'time-field': ['time picker', 'timepicker'],
  timeline: ['activity feed', 'history'],
  toast: ['snackbar', 'notification', 'flash message'],
  toggle: ['toggle button'],
  toolbar: ['action bar'],
  tooltip: ['hint'],
  tree: ['tree view', 'file tree', 'folders'],
  typography: ['font', 'text size'],
  'use-copy': ['clipboard'],
  'use-media-query': ['breakpoint', 'responsive'],
  'use-selection': ['bulk select'],
};

export const otherNamesOf = (url: string): readonly string[] =>
  otherNames[url.replace(`${docsRoute}/`, '')] ?? [];

const list = new Intl.ListFormat('en', { type: 'disjunction' });

const opening = 'Also called ';

type Line = { content: string; heading: undefined };

export const alsoCalled = (url: string): Line[] => {
  const names = otherNamesOf(url);
  return names.length > 0
    ? [{ content: `${opening}${list.format(names)}`, heading: undefined }]
    : [];
};

export const isAlsoCalled = (content: string) => content.startsWith(opening);
