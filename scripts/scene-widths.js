import { readdirSync } from 'node:fs';
import { setTimeout as wait } from 'node:timers/promises';
import { chromium } from 'playwright-core';
import { brokenScenes } from './scene-widths/broken-scenes.js';
import { hiddenFocus } from './scene-widths/hidden-focus.js';
import { checkSite, chrome, inTurn, sideBySide } from './site.js';

const widths = [320, 360, 390, 430, 600, 768, 834, 1024, 1152, 1280, 1440, 1728, 1920, 2560];
const focusWidths = [1440, 390];
const height = 14_000;
const pagesAtOnce = 4;

const root = new URL('../', import.meta.url);
const everyComponent = readdirSync(new URL('content/docs/scenes/', root)).map((file) =>
  file.replace(/\.mdx$/, '')
);
const everyPieceOnOnePage = 'components';
const asked = process.argv.slice(2);
const components = asked.length > 0 ? asked : [everyPieceOnOnePage, ...everyComponent];

const pathOf = (component) =>
  component === everyPieceOnOnePage ? `/docs/${component}` : `/docs/scenes/${component}`;

const settled = async (page, count, before = '', tries = 40) => {
  await wait(150);
  const answer = await page.evaluate(brokenScenes);
  const now = JSON.stringify(answer);
  const isSteady = now === before && answer.count === count && !answer.isMoving;
  if (tries === 0 && answer.count !== count)
    return { faults: [`shows ${answer.count} of ${count} scenes`] };
  return isSteady || tries === 0 ? answer : settled(page, count, now, tries - 1);
};

const faultsAt = async (page, count) => {
  const first = await settled(page, count);
  if (first.faults.length === 0) return [];
  await wait(1000);
  const second = await settled(page, count);
  return second.faults;
};

const focusFaultsIn = async (frame) => {
  const isPage = frame.parentFrame() === null;
  const { count, faults } = await frame.evaluate(
    hiddenFocus,
    isPage ? '[data-slot=preview]' : '[role=dialog], [role=alertdialog]'
  );
  const words = faults.map(
    ({ fault, name, scene }) => `${scene || 'a window'}: focus on "${name}", ${fault}`
  );
  return { count, faults: words };
};

const checkFocus = async (page, component) => {
  await page.keyboard.press('Tab');
  const answers = await inTurn(focusWidths, async (width) => {
    await page.setViewportSize({ width, height });
    await wait(1000);
    const found = await inTurn(page.frames(), focusFaultsIn);
    return {
      count: found.reduce((sum, { count }) => sum + count, 0),
      faults: found.flatMap(({ faults }) => faults).map((fault) => ({ component, fault, width })),
    };
  });
  return {
    controls: answers.reduce((sum, { count }) => sum + count, 0),
    faults: answers.flatMap(({ faults }) => faults),
  };
};

const everySceneIsThere = () => {
  const scenes = [...document.querySelectorAll('article[id]')];
  const isThere = (scene) =>
    scene.querySelector('[data-slot=preview]') !== null ||
    !!scene
      .querySelector('iframe')
      ?.contentDocument?.querySelector('[role=dialog], [role=alertdialog]');
  return scenes.length > 0 && scenes.every(isThere);
};

const patience = 120_000;

const checkComponent = async (browser, url, component) => {
  const page = await browser.newPage({ viewport: { width: 1440, height } });
  await page.goto(`${url}${pathOf(component)}`, {
    waitUntil: 'domcontentloaded',
    timeout: patience,
  });
  await page
    .waitForFunction(everySceneIsThere, undefined, { polling: 250, timeout: patience })
    .catch(() => undefined);
  const count = await page.locator('article[id]').count();
  const answers = await inTurn(widths, async (width) => {
    await page.setViewportSize({ width, height });
    const faults = await faultsAt(page, count);
    return faults.map((fault) => ({ component, fault, width }));
  });
  const focus = await checkFocus(page, component);
  await page.close();
  return { controls: focus.controls, count, faults: [...answers.flat(), ...focus.faults] };
};

const everyPage = readdirSync(new URL('content/docs/', root))
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => `/docs/${file.replace(/\.mdx$/, '').replace(/^index$/, '')}`)
  .concat(everyComponent.map(pathOf));
const brokenPages = (url) =>
  inTurn(everyPage, async (page) => {
    const { ok, status } = await fetch(`${url}${page}`);
    return ok ? [] : [`${page} answers ${status}`];
  }).then((answers) => answers.flat());

const report = (faults) =>
  Object.entries(Object.groupBy(faults, ({ component, fault }) => `${component} / ${fault}`))
    .map(([what, found]) => `  ${what}, at ${found.map(({ width }) => width).join(', ')} px`)
    .join('\n');

const run = async (url) => {
  const broken = await brokenPages(url);
  if (broken.length > 0) throw new Error(`these pages break:\n  ${broken.join('\n  ')}`);
  const browser = await chromium.launch(chrome);
  const check = (component) => checkComponent(browser, url, component);
  const answers = await sideBySide(components, pagesAtOnce, check).finally(() => browser.close());
  const count = answers.reduce((sum, answer) => sum + answer.count, 0);
  const controls = answers.reduce((sum, answer) => sum + answer.controls, 0);
  const faults = answers.flatMap((answer) => answer.faults);
  if (count === 0) throw new Error('found no scenes to check');
  if (faults.length > 0) throw new Error(`these scenes break:\n${report(faults)}`);
  return `${everyPage.length} pages answer, ${count} scenes hold at ${widths.length} widths, ${controls} controls show their focus`;
};

await checkSite({ name: 'Scene widths', port: 4176, run });
