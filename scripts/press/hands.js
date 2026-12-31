const named = (page, role) => (name) => page.getByRole(role, { name, exact: true });

const untilTrue = async (page, locator, check, value) => {
  const element = await locator.elementHandle();
  await page.waitForFunction(check, { element, value });
};

const calmsDown = () =>
  new Promise((done) => {
    requestIdleCallback(() => done(), { timeout: 10_000 });
  });

export const handsOn = (page) => ({
  comesAlive: () =>
    page
      .locator('html[data-alive]')
      .waitFor({ state: 'attached', timeout: 60_000 })
      .then(() => page.evaluate(calmsDown)),

  button: named(page, 'button'),
  checkbox: named(page, 'checkbox'),
  dialog: named(page, 'dialog'),
  field: named(page, 'textbox'),
  item: named(page, 'menuitem'),
  option: named(page, 'option'),
  row: named(page, 'treeitem'),
  words: (text) => page.getByText(text, { exact: true }).first(),

  keys: (...keys) =>
    keys.reduce((done, key) => done.then(() => page.keyboard.press(key)), Promise.resolve()),
  type: (text) => page.keyboard.type(text),

  shows: (locator) => locator.waitFor(),
  goes: (locator) => locator.waitFor({ state: 'hidden' }),
  isInView: (selector) =>
    page.waitForFunction((spot) => {
      const top = document.querySelector(spot)?.getBoundingClientRect().top;
      return top > 0 && top < innerHeight;
    }, selector),
  count: (locator, value) =>
    page.waitForFunction(
      ({ selector, value: wanted }) => document.querySelectorAll(selector).length === wanted,
      { selector: locator, value }
    ),

  isOff: (locator) =>
    untilTrue(page, locator, ({ element }) => getComputedStyle(element).pointerEvents === 'none'),
  swipe: async (locator, by, onTheWay = () => undefined) => {
    const { height, width, x, y } = await locator.boundingBox();
    const from = { x: x + width / 2, y: y + height / 2 };
    const steps = Array.from({ length: 8 }, (_, step) => ({
      x: from.x + (by * (step + 1)) / 8,
      y: from.y,
    }));
    const finger = await page.context().newCDPSession(page);
    const touch = (type, touchPoints) =>
      finger.send('Input.dispatchTouchEvent', { type, touchPoints });
    await touch('touchStart', [from]);
    await steps.reduce(
      (before, point) => before.then(() => touch('touchMove', [point])),
      Promise.resolve()
    );
    await onTheWay();
    await touch('touchEnd', []);
    await finger.detach();
  },
  hasGround: (locator) =>
    untilTrue(
      page,
      locator,
      ({ element }) => getComputedStyle(element).backgroundColor !== 'rgba(0, 0, 0, 0)'
    ),
  selectsNothing: async (locator) => {
    const press = page.evaluate(
      () =>
        new Promise((done) => {
          addEventListener('pointerdown', (event) => done(event.defaultPrevented), { once: true });
        })
    );
    await locator.click();
    if (!(await press)) throw new Error('a pull selects the page');
  },
  pullsWithoutSelecting: async (from, to) => {
    await from.hover();
    await page.mouse.down();
    const mayStart = await page.evaluate(() =>
      document.body.dispatchEvent(new Event('selectstart', { bubbles: true, cancelable: true }))
    );
    await to.hover();
    const selected = await page.evaluate(() => getSelection().toString());
    await page.mouse.up();
    if (mayStart || selected !== '') throw new Error(`a pull selects "${selected}"`);
  },
  hasFocus: (locator) =>
    untilTrue(page, locator, ({ element }) => element === document.activeElement),
  holdsFocus: (locator) =>
    untilTrue(page, locator, ({ element }) => element.contains(document.activeElement)),
  hasValue: (locator, value) =>
    untilTrue(page, locator, ({ element, value: wanted }) => element.value === wanted, value),
  hasWords: (locator, value) =>
    untilTrue(
      page,
      locator,
      ({ element, value: wanted }) => element.textContent.includes(wanted),
      value
    ),
  is: (locator, value) =>
    untilTrue(
      page,
      locator,
      ({ element, value: [name, wanted] }) => element.getAttribute(name) === wanted,
      value
    ),
});
