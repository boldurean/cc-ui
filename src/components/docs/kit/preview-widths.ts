// Preview widths per example. Most form controls are narrowed to 256 px, so a field is shown at
// the width people use it.
export const previewClasses: Partial<Record<string, string>> = {
  'button-38': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  // Our own examples: they set their own maximum width and fill up to it.
  'button-orders': '**:data-[slot=preview]:w-full',
  'button-form': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-md',
  'button-card': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-md',
  'command-grouped': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-sm',
  'command-standalone': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-sm',
  'loader-surfaces': '**:data-[slot=preview]:w-full',
  'loader-timing': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-md',
  'accordion-1': '**:data-[slot=preview]:w-full sm:**:data-[slot=preview]:max-w-[80%]',
  'accordion-2': '**:data-[slot=preview]:w-full sm:**:data-[slot=preview]:max-w-[80%]',
  'accordion-3': '**:data-[slot=preview]:w-full sm:**:data-[slot=preview]:max-w-[80%]',
  'accordion-4': '**:data-[slot=preview]:w-full sm:**:data-[slot=preview]:max-w-[80%]',
  'alert-1': '**:data-[slot=preview]:w-full',
  'alert-2': '**:data-[slot=preview]:w-full',
  'alert-3': '**:data-[slot=preview]:w-full',
  'alert-4': '**:data-[slot=preview]:w-full',
  'alert-5': '**:data-[slot=preview]:w-full',
  'alert-6': '**:data-[slot=preview]:w-full',
  'alert-7': '**:data-[slot=preview]:w-full',
  'autocomplete-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'autocomplete-2': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'autocomplete-3': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'autocomplete-4': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'autocomplete-5': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'autocomplete-6': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'autocomplete-7': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'autocomplete-8': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'autocomplete-9': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'autocomplete-10': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'autocomplete-11': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'autocomplete-12': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'autocomplete-13': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'autocomplete-14': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'card-1':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-2':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-3':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-4':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-5':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-6':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-7':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-8':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-9':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-10':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-11':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-12':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-13':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-14':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-15':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-16':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-17':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-18':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-19':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-20':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'card-21':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'combobox-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-2': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-3': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-4': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-5': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-6': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-7': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-8': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-9': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-10': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-11': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-12': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-13': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-14': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'combobox-18': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'context-menu-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-sm',
  'context-menu-2': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-sm',
  'context-menu-3': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-sm',
  'context-menu-4': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-sm',
  'context-menu-5': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-sm',
  'context-menu-6': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-sm',
  'context-menu-7': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-sm',
  'context-menu-8': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-sm',
  'field-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-2': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-3': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-4': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-5': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-6': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-7': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-8': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-9': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-10': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-11': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-12': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-14': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-16': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-17': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-18': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'field-19': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'fieldset-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'form-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'frame-1': '**:data-[slot=preview]:w-full',
  'frame-3': '**:data-[slot=preview]:w-full',
  'input-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-2': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-3': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-4': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-5': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-6': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-7': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-12': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-2': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-3': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-4': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-5': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-6': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-7': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-9': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-10': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-11': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-12': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-13': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-14': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-15': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-16': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'input-group-17': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-80',
  'meter-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'meter-2': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'meter-3': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'meter-4': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'number-field-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'number-field-2': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'number-field-3': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'number-field-4': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'number-field-5': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'number-field-6': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'number-field-7': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'number-field-8': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'number-field-9': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'progress-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'progress-2': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'progress-3': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'scroll-area-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'scroll-area-4': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'select-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'select-2': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'select-3': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'select-4': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'select-5': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'select-6': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'select-7': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'select-8': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'select-9': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'select-10': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'select-11': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'select-23': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'skeleton-1':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'skeleton-2':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'slider-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'slider-2': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'slider-3': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'slider-4': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'slider-5': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'slider-7': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'slider-23': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'table-1': '**:data-[slot=preview]:w-full',
  'table-2': '**:data-[slot=preview]:w-full',
  'table-5': '**:data-[slot=preview]:w-full',
  'table-7': '**:data-[slot=preview]:w-full',
  'table-8':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-9':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-10':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-11':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-12':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-13':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-14':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-15':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-16':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-17':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-18':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-19':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-20':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-21':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-22':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-23':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-24':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'table-25':
    '**:data-[slot=preview]:w-full **:data-[slot=preview]:flex **:data-[slot=preview]:justify-center',
  'tabs-3': '**:data-[slot=preview]:w-full sm:**:data-[slot=preview]:max-w-80',
  'tabs-4': '**:data-[slot=preview]:w-full sm:**:data-[slot=preview]:max-w-80',
  'textarea-1': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'textarea-2': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'textarea-3': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'textarea-4': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'textarea-5': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
  'textarea-6': '**:data-[slot=preview]:w-full **:data-[slot=preview]:max-w-64',
};

// Examples that need a whole window run in an iframe at this height, in px.
export const framedExamples: Partial<Record<string, number>> = {
  'sidebar-app': 560,
  'sidebar-icons': 560,
  'sidebar-customer': 680,
  'sidebar-levels': 560,
};
