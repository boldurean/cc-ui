import { setTimeout as wait } from 'node:timers/promises';

const pull = async (page, grip, by) => {
  await grip.hover();
  const { height, width, x, y } = await grip.boundingBox();
  await page.mouse.down();
  await page.mouse.move(x + width / 2 + by, y + height / 2, { steps: 8 });
  await page.mouse.up();
};

const pdf = { name: 'plan.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4') };
const zip = { name: 'logs.zip', mimeType: 'application/zip', buffer: Buffer.from('zip') };

const title = (page, name) => page.getByRole('heading', { exact: true, level: 1, name });

const windows = {
  'dialog-1': ({ button, dialog, goes, hasFocus, holdsFocus, keys, shows }) => {
    const trigger = button('Open dialog…');
    const popup = dialog('Edit profile');
    return {
      'a press opens it': () => trigger.click().then(() => shows(popup)),
      'the focus is inside': () => holdsFocus(popup),
      'Tab stays inside': () => keys(...Array(9).fill('Tab')).then(() => holdsFocus(popup)),
      'Escape closes it': () => keys('Escape').then(() => goes(popup)),
      'the focus is back on the button': () => hasFocus(trigger),
    };
  },
  'alert-dialog-1': ({ button, goes, page, shows }) => {
    const popup = page.getByRole('alertdialog');
    return {
      'a press opens it': () =>
        button('Delete account…')
          .click()
          .then(() => shows(popup)),
      'a press outside leaves it open': () =>
        page.mouse
          .click(5, 5)
          .then(() => page.waitForTimeout(400))
          .then(() => shows(popup)),
      'Cancel closes it': () =>
        button('Cancel')
          .click()
          .then(() => goes(popup)),
    };
  },
  'sheet-1': ({ button, dialog, goes, shows }) => ({
    'a press opens it': () =>
      button('Open order')
        .click()
        .then(() => shows(dialog('Order PO-48221'))),
    'the button in it closes it': () =>
      button('Close')
        .last()
        .click()
        .then(() => goes(dialog('Order PO-48221'))),
  }),
  'drawer-1': ({ button, dialog, goes, keys, shows }) => ({
    'a press opens it': () =>
      button('Open drawer')
        .click()
        .then(() => shows(dialog('Notifications'))),
    'Escape closes it': () => keys('Escape').then(() => goes(dialog('Notifications'))),
  }),
  'popover-1': ({ button, field, goes, shows, type }) => ({
    'a press opens it': () =>
      button('Open popover…')
        .click()
        .then(() => shows(field('Your feedback'))),
    'sending closes it': () =>
      field('Your feedback')
        .click()
        .then(() => type('Show the stock'))
        .then(() => button('Send feedback').click())
        .then(() => goes(field('Your feedback'))),
  }),
  'tooltip-1': ({ button, goes, keys, page, shows }) => {
    const popup = page.locator('[data-slot=tooltip-popup]');
    return {
      'the keyboard brings the words': () =>
        keys('Tab')
          .then(() => shows(popup))
          .then(() => shows(button('Print label'))),
      'Escape takes them away': () => keys('Escape').then(() => goes(popup)),
    };
  },
  'image-viewer-1': ({ button, dialog, goes, hasGround, keys, page, shows, swipe, words }) => ({
    'a press opens that picture': () =>
      page
        .locator('[data-slot=image-viewer-trigger]')
        .nth(1)
        .click()
        .then(() => shows(words('Disk 7, amber light.jpg'))),
    'the arrow key turns to the next one': () =>
      keys('ArrowRight').then(() => shows(words('Serial number.jpg'))),
    'a finger to the right brings the one before, and the same photo stays': () => {
      const neighbor = page.locator('[data-slot=image-viewer-neighbor] img').first();
      return swipe(page.locator('[data-slot=image-viewer-stage]'), 200, () =>
        shows(neighbor).then(() =>
          neighbor.evaluate((photo) => photo.setAttribute('data-came', ''))
        )
      )
        .then(() => shows(words('Disk 7, amber light.jpg')))
        .then(() => shows(page.locator('[data-slot=image-viewer-picture] [data-came]')));
    },
    'a finger to the left turns on': () =>
      swipe(page.locator('[data-slot=image-viewer-stage]'), -200).then(() =>
        shows(words('Serial number.jpg'))
      ),
    'over a zoomed picture the cross has a ground of its own': () =>
      keys('+').then(() => hasGround(button('Close'))),
    'Escape puts it back': () => keys('Escape').then(() => goes(dialog('Serial number.jpg'))),
    'a second press puts it back too, and never zooms in': () =>
      page
        .locator('[data-slot=image-viewer-trigger]')
        .first()
        .click()
        .then(() => page.waitForTimeout(150))
        .then(() => page.mouse.down({ clickCount: 2 }))
        .then(() => page.mouse.up({ clickCount: 2 }))
        .then(() => goes(page.locator('[data-image-viewer]'))),
    'pulled far enough, it goes home': () =>
      page
        .locator('[data-slot=image-viewer-trigger]')
        .first()
        .click()
        .then(() => shows(words('Rack A4, front.jpg')))
        .then(() => page.waitForTimeout(500))
        .then(() => pull(page, page.locator('[data-slot=image-viewer-picture]'), 160))
        .then(() => goes(page.locator('[data-image-viewer]'))),
  }),
};

const lists = {
  'menu-1': ({ button, goes, hasFocus, item, keys, page, shows }) => ({
    'the keyboard opens it': () =>
      button('Music')
        .focus()
        .then(() => keys('Enter'))
        .then(() => shows(item(/Play/))),
    'the arrow keys move': () => keys('End', 'Home').then(() => hasFocus(item(/Play/))),
    'an arrow opens a menu in the menu': () =>
      item('Sort by')
        .focus()
        .then(() => keys('ArrowRight'))
        .then(() => shows(page.getByRole('menuitemradio', { name: 'Album' }))),
    'Escape closes everything': () => keys('Escape', 'Escape').then(() => goes(item(/Play/))),
  }),
  'context-menu-1': ({ goes, item, page, shows }) => ({
    'the right button opens it': () =>
      page
        .locator('[data-slot=context-menu-trigger]')
        .click({ button: 'right' })
        .then(() => shows(item('Duplicate'))),
    'a choice closes it': () =>
      item('Duplicate')
        .click()
        .then(() => goes(item('Duplicate'))),
  }),
  'select-1': ({ hasWords, keys, option, page, shows, type }) => {
    const trigger = page.getByRole('combobox');
    return {
      'the keyboard opens it': () =>
        trigger
          .focus()
          .then(() => keys('Enter'))
          .then(() => shows(option('Vite'))),
      'a letter finds the item, and Enter picks it': () =>
        page
          .waitForTimeout(300)
          .then(() => type('v'))
          .then(() => keys('Enter'))
          .then(() => hasWords(trigger, 'Vite')),
    };
  },
  'combobox-1': ({ count, hasValue, keys, page, shows, type, words }) => {
    const input = page.getByRole('combobox');
    return {
      'typing makes the list shorter': () =>
        input
          .click()
          .then(() => type('gra'))
          .then(() => count('[role=option]', 1)),
      'the arrow and Enter pick the item': () =>
        keys('ArrowDown', 'Enter').then(() => hasValue(input, 'Grape')),
      'it says when nothing fits': () =>
        input.fill('zzz').then(() => shows(words('No fruits match.'))),
    };
  },
  'autocomplete-1': ({ count, hasValue, keys, page, type }) => {
    const input = page.getByRole('combobox');
    return {
      'typing brings what fits': () =>
        input
          .click()
          .then(() => type('pea'))
          .then(() => count('[role=option]', 2)),
      'the arrow and Enter take one': () =>
        keys('ArrowDown', 'ArrowDown', 'Enter').then(() => hasValue(input, 'Pear')),
      'any other text stays': () => input.fill('Lychee').then(() => hasValue(input, 'Lychee')),
    };
  },
  'tree-1': ({ hasFocus, is, keys, row, shows, type }) => ({
    'an arrow opens a branch': () =>
      row('Leeds')
        .focus()
        .then(() => keys('ArrowRight'))
        .then(() => is(row('Leeds'), ['aria-expanded', 'true']))
        .then(() => shows(row('Leeds'))),
    'a letter jumps to a name': () => type('c').then(() => hasFocus(row('Cork'))),
    'the other arrow closes it': () =>
      row('Leeds')
        .focus()
        .then(() => keys('ArrowLeft'))
        .then(() => is(row('Leeds'), ['aria-expanded', 'false'])),
  }),
  'data-table-1': ({ button, count, page, shows }) => {
    const rows = '[data-slot=table-body] tr';
    return {
      'the search finds rows': () =>
        page
          .getByPlaceholder('Search parts')
          .fill('cable')
          .then(() => count(rows, 3)),
      'all rows come back': () =>
        page
          .getByPlaceholder('Search parts')
          .fill('')
          .then(() => count(rows, 6)),
      'a press on a name sorts': () =>
        button('In stock')
          .click()
          .then(() => shows(page.locator('th[aria-sort=ascending], th[aria-sort=descending]'))),
      'the next page shows the rest': () =>
        button('Next page')
          .click()
          .then(() => count(rows, 5)),
    };
  },
  'data-table-2': ({ button, goes, hasFocus, keys, page, shows }) => {
    const boxForAll = page.getByRole('checkbox', { name: 'All rows on this page' });
    return {
      'an action on picked rows leaves the focus on the box for all rows': () =>
        button('Move to Cork')
          .focus()
          .then(() => keys('Enter'))
          .then(() => goes(button('Move to Cork')))
          .then(() => hasFocus(boxForAll)),
      'Space on it picks them all': () => keys('Space').then(() => shows(button('Clear'))),
      'Clear leaves the focus there too': () =>
        button('Clear')
          .focus()
          .then(() => keys('Enter'))
          .then(() => goes(button('Clear')))
          .then(() => hasFocus(boxForAll)),
    };
  },
  'data-table-5': ({ button, goes, hasFocus, keys, page }) => ({
    'Clear filters leaves the focus on the first filter': () =>
      button('Clear filters')
        .focus()
        .then(() => keys('Enter'))
        .then(() => goes(button('Clear filters')))
        .then(() => hasFocus(page.locator('[data-slot=data-table-filter] button').first())),
  }),
  'data-table-21': ({ button, dialog, goes, hasFocus, hasWords, keys, page, shows }) => ({
    'a press on a row opens its details': () =>
      page
        .getByRole('cell', { name: 'Leeds' })
        .click()
        .then(() => hasWords(dialog('LT-166'), 'The battery runs out fast')),
    'Escape closes them': () => keys('Escape').then(() => goes(dialog('LT-166'))),
    'Enter on a laptop opens it too': () =>
      button('LT-152')
        .focus()
        .then(() => keys('Enter'))
        .then(() => shows(dialog('LT-152'))),
    'the way back leads to the same laptop': () =>
      keys('Escape')
        .then(() => goes(dialog('LT-152')))
        .then(() => hasFocus(button('LT-152'))),
    'on a phone they come from below': () =>
      page
        .setViewportSize({ height: 800, width: 390 })
        .then(() => button('LT-161').click())
        .then(() => shows(page.locator('[data-slot=drawer-popup]'))),
  }),
  'data-table-22': ({ button, checkbox, hasFocus, is, option, page, shows, words }) => {
    const first = page.locator('[data-slot=frame-panel] li').first();
    return {
      'a narrow place shows a list, and the same two are picked': () =>
        page
          .setViewportSize({ height: 800, width: 390 })
          .then(() => shows(first))
          .then(() => is(checkbox('LT-152'), ['aria-checked', 'true'])),
      'extending two leaves the focus on a box people see': () =>
        button('Extend the warranty')
          .focus()
          .then(() => page.keyboard.press('Enter'))
          .then(() => shows(words('2 extended by a year')))
          .then(() => hasFocus(checkbox('LT-161'))),
      'the field above sorts the list': () =>
        page
          .getByRole('combobox', { name: 'Sort by' })
          .click()
          .then(() => option('Person, A to Z').click())
          .then(() => shows(first.getByText('LT-180'))),
    };
  },
};

const choices = {
  'sidebar-icons': ({ button, item, keys, page, shows }) => ({
    'a site opens from the list': () =>
      button('Cork')
        .click()
        .then(() => shows(title(page, 'Cork'))),
    'folded to icons, the sites open in a menu': () =>
      keys('ControlOrMeta+b')
        .then(() => button('Sites').click())
        .then(() => item('Leeds').click())
        .then(() => shows(title(page, 'Leeds'))),
  }),
  'switch-1': ({ is, keys, page, words }) => {
    const toggle = page.getByRole('switch');
    return {
      'the space key turns it on': () =>
        toggle
          .focus()
          .then(() => keys('Space'))
          .then(() => is(toggle, ['aria-checked', 'true'])),
      'a press on its words turns it off': () =>
        words('Marketing emails')
          .click()
          .then(() => is(toggle, ['aria-checked', 'false'])),
    };
  },
  'radio-group-1': ({ is, keys, page }) => {
    const radio = (name) => page.getByRole('radio', { name });
    return {
      'the arrow key picks the next one': () =>
        radio('Next.js')
          .focus()
          .then(() => keys('ArrowDown'))
          .then(() => is(radio('Vite'), ['aria-checked', 'true'])),
      'only one is on': () => is(radio('Next.js'), ['aria-checked', 'false']),
    };
  },
  'tabs-1': ({ is, keys, page }) => {
    const tab = (name) => page.getByRole('tab', { name });
    return {
      'the arrow key and Enter open the next one': () =>
        tab('Tab 1')
          .focus()
          .then(() => keys('ArrowRight', 'Enter'))
          .then(() => is(tab('Tab 2'), ['aria-selected', 'true'])),
      'a press opens another': () =>
        tab('Tab 3')
          .click()
          .then(() => is(tab('Tab 3'), ['aria-selected', 'true'])),
    };
  },
  'accordion-1': ({ button, goes, shows, words }) => {
    const answer = words('Of course! Base UI is free and open source.');
    const question = button('Can I use it for my project?');
    return {
      'one answer is open from the start': () => shows(answer),
      'a press closes it': () => question.click().then(() => goes(answer)),
      'a second press opens it': () => question.click().then(() => shows(answer)),
    };
  },
  'use-selection-1': ({ button, page, shows, words }) => {
    const boxes = page.getByRole('checkbox');
    return {
      'Shift picks everything between two presses': () =>
        boxes
          .nth(3)
          .click()
          .then(() => boxes.nth(5).click({ modifiers: ['Shift'] }))
          .then(() => shows(words('4 picked'))),
      'the box at the top picks all': () =>
        boxes
          .first()
          .click()
          .then(() => shows(words('5 picked'))),
      'Clear empties the list': () =>
        button('Clear')
          .click()
          .then(() => shows(words('Nothing picked'))),
    };
  },
  'stepper-1': ({ button, is, page }) => {
    const step = (at) => page.locator('[data-slot=stepper-trigger]').nth(at);
    return {
      'the button leads to the next step': () =>
        button('Continue')
          .click()
          .then(() => is(step(3), ['aria-current', 'step'])),
      'a press on a step leads back': () =>
        step(0)
          .click()
          .then(() => is(step(0), ['aria-current', 'step'])),
    };
  },
};

const fields = {
  'number-field-1': ({ button, hasValue, keys, page }) => {
    const input = page.getByRole('textbox');
    return {
      'the arrow key adds one': () =>
        input
          .focus()
          .then(() => keys('ArrowUp'))
          .then(() => hasValue(input, '2')),
      'the button adds one': () =>
        button('Increase quantity')
          .click()
          .then(() => hasValue(input, '3')),
      'it never goes under the least': () =>
        input
          .focus()
          .then(() => keys(...Array(5).fill('ArrowDown')))
          .then(() => hasValue(input, '0')),
    };
  },
  'otp-field-1': ({ hasValue, page, type }) => {
    const boxes = page.getByRole('textbox');
    return {
      'the code runs from box to box': () =>
        boxes
          .first()
          .click()
          .then(() => type('481526'))
          .then(() => hasValue(boxes.nth(5), '6')),
    };
  },
  'time-field-1': ({ hasValue, keys, page }) => {
    const input = page.getByRole('combobox');
    return {
      'it understands 930': () =>
        input
          .fill('930')
          .then(() => keys('Tab'))
          .then(() => hasValue(input, '09:30')),
      'it understands 2 pm': () =>
        input
          .fill('2 pm')
          .then(() => keys('Tab'))
          .then(() => hasValue(input, '14:00')),
    };
  },
  'date-picker-1': ({ button, goes, hasFocus, hasWords, keys, page, shows }) => {
    const trigger = page.locator('#delivery-day');
    const month = page.getByRole('grid');
    return {
      'a press opens the month': () => trigger.click().then(() => shows(month)),
      'a press on a day takes it': () =>
        button(/December 24th/)
          .click()
          .then(() => hasWords(trigger, '24 December 2026')),
      'the month is gone': () => goes(month),
      'opened with a key, the focus is on the chosen day': () =>
        trigger
          .focus()
          .then(() => keys('Enter'))
          .then(() => hasFocus(button(/December 24th/))),
      'the arrows and Enter pick the day before': () =>
        keys('ArrowLeft', 'Enter').then(() => hasWords(trigger, '23 December 2026')),
    };
  },
  'slider-1': ({ hasValue, keys, page }) => {
    const slider = page.getByRole('slider');
    return {
      'the arrow key moves it': () =>
        slider
          .focus()
          .then(() => keys('ArrowRight'))
          .then(() => hasValue(slider, '51')),
    };
  },
  'file-upload-1': ({ button, goes, page, shows, words }) => {
    const input = page.locator('input[type=file]').first();
    return {
      'it takes a file': () => input.setInputFiles([pdf]).then(() => shows(words('plan.pdf'))),
      'it says why it refuses another': () =>
        input.setInputFiles([zip]).then(() => shows(words('This is not a PDF or a photo'))),
      'a file goes when people remove it': () =>
        button('Remove plan.pdf')
          .click()
          .then(() => goes(words('plan.pdf'))),
    };
  },
  'text-editor-1': ({ button, hasWords, is, keys, page, type }) => {
    const text = page.getByRole('textbox', { name: 'Answer' });
    return {
      'it takes what people type': () =>
        text
          .click()
          .then(() => keys('ControlOrMeta+End'))
          .then(() => type(' Call me.'))
          .then(() => hasWords(text, 'Call me.')),
      'a tool stays pressed': () =>
        button('Bold')
          .click()
          .then(() => is(button('Bold'), ['aria-pressed', 'true'])),
    };
  },
  'resizable-1': ({ keys, page, selectsNothing }) => {
    const handle = page.getByRole('separator', { name: 'Width of the ticket list' });
    const width = () => handle.getAttribute('aria-valuenow').then(Number);
    return {
      'a pull at the handle selects nothing': () => selectsNothing(handle),
      'the arrow key makes the list wider': async () => {
        const before = await width();
        await handle.focus();
        await keys('ArrowRight', 'ArrowRight');
        const after = await width();
        if (after <= before) throw new Error(`it stays at ${after}`);
      },
    };
  },
  'use-copy-1': ({ button, shows, words }) => ({
    'it says that it copied': () =>
      button('Copy PO-48213')
        .click()
        .then(() => shows(words('Copied'))),
  }),
};

const forms = {
  'forms-1': ({ button, field, hasFocus, keys, option, page, shows, type, words }) => {
    const serial = field('Serial number');
    const fault = page.getByRole('combobox', { name: 'What is wrong' });
    const send = () => button('Send report').click();
    return {
      'an empty form says what is missing': () =>
        send()
          .then(() => shows(words('Use the format SN-1234-5678')))
          .then(() => shows(words('Pick what is wrong'))),
      'the focus is in the first wrong field': () => hasFocus(serial),
      'the last question comes only when it applies': () =>
        fault
          .click()
          .then(() => option('Something else').click())
          .then(() => shows(field('What happened'))),
      'the focus skips the fields that are right': () =>
        serial
          .fill('SN-7731-0049')
          .then(send)
          .then(() => hasFocus(field('What happened'))),
      'the server answers at its field': () =>
        type('The fan is loud')
          .then(send)
          .then(() => shows(words('No device has this number. Check the label again')))
          .then(() => hasFocus(serial)),
      'leaving the field keeps the answer': () =>
        keys('Tab').then(() => shows(words('No device has this number. Check the label again'))),
      'the right number opens a ticket': () =>
        serial
          .fill('SN-7731-0048')
          .then(send)
          .then(() => shows(words('Ticket T-2054 is open'))),
    };
  },
  'forms-2': ({ button, hasFocus, page, shows, words }) => {
    const part = (line) => page.getByRole('combobox', { name: `Part in line ${line}` });
    return {
      'an empty line says what it needs': () =>
        button('Send order')
          .click()
          .then(() => shows(words('Pick a part')))
          .then(() => hasFocus(part(2))),
      'a new line takes the focus': () =>
        button('Add a line')
          .click()
          .then(() => hasFocus(part(3))),
      'a line that goes hands the focus on': () =>
        button('Take line 1 out')
          .click()
          .then(() => hasFocus(button('Add a line'))),
    };
  },
  'forms-3': ({ button, checkbox, field, hasFocus, shows, words }) => {
    const text = checkbox('Send a text');
    return {
      'it counts what is not saved': () =>
        text.click().then(() => shows(words('1 change not saved'))),
      'Undo takes it back': () =>
        button('Undo')
          .click()
          .then(() => shows(words('All saved'))),
      'an empty number takes the focus': () =>
        field('Warn me at')
          .fill('')
          .then(() => button('Save').click())
          .then(() => hasFocus(field('Warn me at')))
          .then(() => button('Undo').click()),
      'what is saved is the new start': () =>
        text
          .click()
          .then(() => button('Save').click())
          .then(() => shows(words('All saved')))
          .then(() => text.click())
          .then(() => shows(words('1 change not saved'))),
    };
  },
  'forms-4': ({ field, shows, words }) => ({
    'a taken code says who has it': () =>
      field('Short code')
        .fill('crk')
        .then(() => shows(words('Cork has this code. Try another one'))),
    'a free one says so': () =>
      field('Short code')
        .fill('gwy')
        .then(() => shows(words('GWY is free'))),
  }),
  'forms-5': ({ button, field, goes, hasFocus, keys, option, page, shows, words }) => {
    const missing = words('Write a name, such as Galway');
    const closing = page.getByRole('combobox', { name: 'Closes at' });
    const goOnFrom = (step) =>
      page.getByRole('region', { name: step }).getByRole('button', { name: 'Continue' });
    const closeAt = (time) => closing.fill(time).then(() => keys('Tab'));
    const send = () => button('Set up the site').click();
    return {
      'Continue says what is missing, and the focus goes there': () =>
        goOnFrom('Site')
          .click()
          .then(() => shows(missing))
          .then(() => hasFocus(field('Name'))),
      'the message goes as soon as people write': () =>
        page.keyboard.type('Cork').then(() => goes(missing)),
      'a double press on Continue opens the next step and not the one after it': () =>
        page
          .getByRole('combobox', { name: 'Run by' })
          .click()
          .then(() => option('Tim Collins').click())
          .then(() => goOnFrom('Site').dblclick())
          .then(() => page.waitForTimeout(400))
          .then(() => shows(words('Step 2 of 3'))),
      'a rule about two fields speaks at the second one': () =>
        closeAt('07:00')
          .then(() => goOnFrom('Hours').click())
          .then(() => shows(words('Pick a time after it opens'))),
      'the no of the server leads back to its field': () =>
        closeAt('17:00')
          .then(() => goOnFrom('Hours').click())
          .then(send)
          .then(() => shows(words('Cork exists already. Take another name')))
          .then(() => hasFocus(field('Name'))),
      'people fix it, pass every step again and send': () =>
        field('Name')
          .fill('Galway')
          .then(() => goOnFrom('Site').click())
          .then(() => goOnFrom('Hours').click())
          .then(send)
          .then(() => shows(words('Galway is set up'))),
    };
  },
};

const slowly = (route) => wait(800).then(() => route.continue());

const thereAndBack =
  (spot) =>
  ({ comesAlive, isInView, page, shows }) => ({
    'people who scroll before the page is alive stay where they are': () =>
      page
        .reload({ waitUntil: 'commit' })
        .then(() => page.locator(spot).evaluate((place) => place.scrollIntoView()))
        .then(comesAlive)
        .then(() => page.waitForTimeout(1000))
        .then(() => isInView(spot)),
    'a link opens another page': () =>
      page
        .getByRole('link', { exact: true, name: 'Tabs' })
        .first()
        .click()
        .then(() => shows(title(page, 'Tabs'))),
    'the way back leads to the same place': () => page.goBack().then(() => isInView(spot)),
  });

const middleOf = async (locator) => {
  const { x, y, width, height } = await locator.boundingBox();
  return [x + width / 2, y + height / 2];
};

const windowIn = (page, spot, name) => {
  const frame = page.locator(`iframe[title="${name}"]`);
  const inside = page.frameLocator(`iframe[title="${name}"]`);
  const ready = () =>
    page
      .locator(spot)
      .evaluate((heading) => heading.scrollIntoView())
      .then(() => frame.waitFor())
      .then(() => page.waitForTimeout(700));
  return {
    inside,
    pointAt: async (words) => {
      await ready();
      await page.mouse.move(...(await middleOf(inside.getByText(words))));
    },
    pressOn: async (button, role = 'button') => {
      await ready();
      await page.mouse.click(...(await middleOf(inside.getByRole(role, { name: button }))));
    },
    stands: () =>
      frame.evaluate(({ parentElement: stage }) => {
        stage.scrollLeft = 40;
        if (stage.scrollLeft !== 0) throw new Error('it goes aside');
      }),
  };
};

const scrollsOn = async (page) => {
  const before = await page.evaluate(() => scrollY);
  await page.mouse.wheel(0, 200);
  await page.waitForFunction((top) => scrollY > top + 100, before);
};

const site = {
  '/docs': ({ goes, hasFocus, holdsFocus, keys, page, shows, type }) => {
    const pastTheMenu = page.getByRole('link', { name: 'Skip to the page' });
    const search = page.getByRole('dialog');
    const menu = page.locator('[data-slot=sidebar] [data-slot=sidebar-menu]').first();
    const dark = page.locator('html.dark');
    const home = page.getByRole('link', { exact: true, name: 'CC UI' }).first();
    const docs = page.getByRole('link', { name: 'Open the docs' });
    return {
      'the first Tab offers a way past the menu': () =>
        keys('Tab').then(() => hasFocus(pastTheMenu)),
      'Enter takes it': () => keys('Enter', 'Tab').then(() => holdsFocus(page.locator('main'))),
      'the search opens with a shortcut': () =>
        keys('ControlOrMeta+k').then(() => shows(search.getByRole('combobox'))),
      'it knows the names other libraries use': () =>
        type('snackbar').then(() => shows(search.getByRole('option').getByText('Toast'))),
      'Enter opens the page': () => keys('Enter').then(() => page.waitForURL('**/docs/toast')),
      'the search is gone': () => goes(search),
      'the menu is there': () => shows(menu),
      'a dark system makes it dark': () =>
        page.emulateMedia({ colorScheme: 'dark' }).then(() => shows(dark)),
      'it stays dark on the way home': () =>
        home
          .click()
          .then(() => shows(docs))
          .then(() => shows(dark)),
      'and on the way back': () =>
        docs
          .click()
          .then(() => shows(menu))
          .then(() => shows(dark)),
    };
  },
  '/docs/components': ({ button, dialog, goes, isInView, keys, page, shows }) => {
    const piece = (slug) => page.locator(`article[id="${slug}"]`);
    return {
      'a button of a group leaves only that group': () =>
        button('Open over the page')
          .click()
          .then(() => goes(piece('menu')))
          .then(() => shows(piece('dialog'))),
      'a dialog opens over the page': () =>
        button('Pick a delivery slot…')
          .click()
          .then(() => shows(dialog('Pick a delivery slot'))),
      'Escape closes it': () => keys('Escape').then(() => goes(dialog('Pick a delivery slot'))),
      'All brings the others back': () =>
        button('All')
          .click()
          .then(() => shows(piece('menu'))),
      'a piece far down wakes up': () =>
        piece('accordion')
          .getByRole('button', { name: 'Who to call first' })
          .click()
          .then(() => shows(piece('accordion').getByRole('region', { name: 'Who to call first' }))),
      'a name leads to the guide': () =>
        piece('tabs')
          .scrollIntoViewIfNeeded()
          .then(() => page.waitForTimeout(400))
          .then(() => piece('tabs').getByRole('link', { name: 'Tabs' }).click())
          .then(() => shows(title(page, 'Tabs'))),
      'the way back leads to the same place': () => page.goBack().then(() => isInView('#tabs')),
    };
  },
  '/docs/forms': ({ button, comesAlive, goes, isOff, keys, page, shows, words }) => {
    const send = button('Send report');
    return {
      'a button is off until the page is alive': () =>
        page
          .route(/\/assets\/.*\.js$/, slowly)
          .then(() => page.reload({ waitUntil: 'commit' }))
          .then(() => isOff(send)),
      'the loader says why': () => shows(words('Adding interactions to the components')),
      'Enter on it does not send the form and load the page again': () =>
        send
          .focus()
          .then(() => keys('Enter'))
          .then(comesAlive)
          .then(() => page.waitForFunction(() => location.search === '')),
      'it works once the page is alive': () =>
        send.click().then(() => shows(page.locator('[data-slot=field-error]').first())),
      'the loader leaves': () => goes(words('Interactions added')),
    };
  },
  '/docs/patterns': ({ goes, isInView, page, shows }) => {
    const card = page.locator('main li a', { hasText: 'Dialogs and sheets' });
    return {
      'a drawing leads to its page': () =>
        card.click().then(() => shows(title(page, 'Dialogs and sheets'))),
      'the way back leads to the same place': () =>
        page.goBack().then(() => isInView('main li a[href="/docs/dialogs-and-sheets"]')),
      'the old page Which component? leads here': () =>
        page
          .goto(new URL('/docs/which-component', page.url()).href)
          .then(() => shows(title(page, 'Patterns')))
          .then(() => goes(title(page, 'Which component?'))),
    };
  },
  '/docs/deleting': ({ goes, page, shows }) => {
    const { inside, pressOn, stands } = windowIn(page, '#ask-first', 'Ask first');
    const question = inside.getByRole('alertdialog');
    return {
      'the question stands open': () => shows(question),
      'the first press on its button counts': () =>
        pressOn('Keep draft').then(() => goes(question)),
      'a press with the mouse leaves no ring': () => goes(inside.locator(':focus-visible').first()),
      'the button behind it asks again': () => pressOn('Delete draft').then(() => shows(question)),
      'nothing pushes the window aside': stands,
    };
  },
  '/docs/dialogs-and-sheets': ({ page, shows }) => {
    const { inside, pressOn, stands } = windowIn(page, '#dialog', 'Dialog');
    const sheet = windowIn(page, '#sheet', 'Sheet');
    return {
      'the first press in an open dialog picks': () =>
        shows(inside.getByRole('dialog'))
          .then(() => pressOn('CSV', 'radio'))
          .then(() => shows(inside.getByRole('radio', { checked: true, name: 'CSV' }))),
      'the dialog stands still': stands,
      'the page scrolls on over a window nobody has pressed': () =>
        shows(sheet.inside.getByRole('dialog'))
          .then(() => sheet.pointAt('Patch cable, 3 m'))
          .then(() => scrollsOn(page)),
    };
  },
  '/docs/button': ({ is, isInView, keys, page }) => {
    const farDown = 5000;
    const views = page.getByRole('navigation', { name: 'Guide and scenes' });
    const view = (name) => views.getByRole('link', { name });
    const pageIsAt = (place) =>
      page.waitForFunction((wanted) => Math.round(scrollY) === wanted, place);
    return {
      'far down the page the way to the scenes is still in view': () =>
        page
          .evaluate((place) => window.scrollTo(0, place), farDown)
          .then(() => pageIsAt(farDown))
          .then(() => isInView('a[href="/docs/scenes/button"]')),
      'the keyboard goes through the bar, and the page stays where it is': () =>
        view('Guide')
          .evaluate((link) => link.focus({ preventScroll: true }))
          .then(() => keys('Tab', 'Tab', 'Shift+Tab', 'Shift+Tab'))
          .then(() => page.waitForTimeout(300))
          .then(() => pageIsAt(farDown)),
      'Scenes leads to the start of the scenes': () =>
        keys('Tab', 'Enter')
          .then(() => page.waitForURL('**/docs/scenes/button'))
          .then(() => is(view('Scenes'), ['aria-current', 'page']))
          .then(() => pageIsAt(0)),
      'Guide leads back': () =>
        view('Guide')
          .click()
          .then(() => page.waitForURL('**/docs/button'))
          .then(() => is(view('Guide'), ['aria-current', 'page'])),
    };
  },
  '/docs/select': thereAndBack('#installation'),
  '/docs/scenes/form': thereAndBack('#one-step-of-three'),
  '/docs/scenes/data-table': ({ page, shows }) => {
    const scene = page.locator('#from-table-to-list');
    const grip = scene.getByRole('separator', { name: 'Width of the scene' });
    const staysTogether = () =>
      page.waitForFunction(() => {
        const part = (selector) => document.querySelector(`#from-table-to-list ${selector}`);
        const table = part('[data-slot=frame]').getBoundingClientRect();
        const handle = part('[data-slot=resizable-handle]').getBoundingClientRect();
        const words = part('[data-slot=resizable-panel]:not([data-sized]) p');
        const areWhole = words.clientWidth > 0 && words.scrollWidth <= words.clientWidth;
        return Math.abs(handle.left - table.right) < 2 && areWhole;
      });
    return {
      'pulled far to the right, the grip stays at the table and its words stay whole': () =>
        scene
          .scrollIntoViewIfNeeded()
          .then(() => pull(page, grip, 260))
          .then(staysTogether),
      'they stay together in a smaller window': () =>
        page.setViewportSize({ height: 800, width: 1024 }).then(staysTogether),
      'pulled to the left, the table becomes a list': () =>
        pull(page, grip, -260).then(() => shows(scene.getByText('Until March 2027'))),
    };
  },
  '/docs/scenes/menu': ({ button, goes, is, isInView, page, shows }) => {
    const groups = page.locator('section:has(h2)');
    const contents = page.getByRole('navigation', { name: 'On this page' }).getByRole('link');
    const spotOf = (link) => link.getAttribute('href');
    const leadsToItsScene = (link) =>
      link
        .click()
        .then(() => spotOf(link))
        .then(isInView)
        .then(() => is(link, ['data-active', 'true']));
    return {
      'a button of a group leaves only its scenes': () =>
        page
          .getByRole('group', { name: 'Show scenes for' })
          .getByRole('button')
          .nth(1)
          .click()
          .then(() => goes(groups.nth(1)))
          .then(() => shows(groups.first())),
      'All brings the others back': () =>
        button('All')
          .click()
          .then(() => shows(groups.nth(1))),
      'a wide window has a list of the scenes, and a name leads there': () =>
        page
          .setViewportSize({ height: 1000, width: 1920 })
          .then(() => leadsToItsScene(contents.nth(6))),
      'the last name is marked at the end of the page too': () => leadsToItsScene(contents.last()),
      'on a laptop the list is gone': () =>
        page.setViewportSize({ height: 800, width: 1440 }).then(() => goes(contents.first())),
    };
  },
  '/docs/use-media-query': ({ keys, page, selectsNothing, shows }) => {
    const handle = page.getByRole('separator', { name: 'Width of the window' });
    const width = () => handle.getAttribute('aria-valuenow').then(Number);
    return {
      'a pull at the handle selects nothing': () =>
        shows(handle).then(() => selectsNothing(handle)),
      'after a pull the arrow keys go on from there': async () => {
        await pull(page, handle, 120);
        const pulled = await width();
        await keys('ArrowLeft');
        const after = await width();
        if (after !== pulled - 32) throw new Error(`from ${pulled} to ${after}`);
      },
    };
  },
  '/docs/tooltip': ({ page }) => ({
    'the menu shows the page people are on': () =>
      page.waitForFunction(() => {
        const link = document.querySelector('[data-slot=sidebar] [aria-current=page]');
        const { bottom, top } = link.getBoundingClientRect();
        return top > 0 && bottom < innerHeight;
      }),
  }),
};

const charts = {
  'multiple-charts-5': ({ page, pullsWithoutSelecting, words }) => {
    const chart = page.locator('[data-slot=chart]');
    return {
      'a pull from chart to chart selects nothing': () =>
        pullsWithoutSelecting(chart.first(), chart.last()),
      'after it people can select words again': async () => {
        await words('Memory').dblclick();
        const selected = await page.evaluate(() => getSelection().toString().trim());
        if (selected !== 'Memory') throw new Error(`selected "${selected}"`);
      },
    };
  },
};

const examples = { ...windows, ...lists, ...choices, ...fields, ...forms, ...charts };

export const flows = [
  ...Object.entries(examples).map(([name, steps]) => ({ name, path: `/examples/${name}`, steps })),
  ...Object.entries(site).map(([path, steps]) => ({ name: path, path, steps })),
];
