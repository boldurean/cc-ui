import { spawn } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { setTimeout as wait } from 'node:timers/promises';
import { chromium } from 'playwright-core';
import { brokenScenes } from './scene-widths/broken-scenes.js';
import { hiddenFocus } from './scene-widths/hidden-focus.js';

const widths = [320, 360, 390, 430, 600, 768, 834, 1024, 1152, 1280, 1440, 1728, 1920, 2560];
const focusWidths = [1440, 390];
const height = 14_000;
const pagesAtOnce = 4;
const port = 4176;

const { CHROME_PATH: executablePath } = process.env;
const chrome = executablePath ? { executablePath } : { channel: 'chrome' };

const root = new URL('../', import.meta.url);
const everyComponent = readdirSync(new URL('content/docs/scenes/', root)).map((file) =>
  file.replace(/\.mdx$/, '')
);
const asked = process.argv.slice(2);
const components = asked.length > 0 ? asked : everyComponent;

const serve = () => {
  const server = spawn(
    'node_modules/.bin/vite',
    ['preview', '--port', String(port), '--strictPort'],
    { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] }
  );
  return { url: `http://localhost:${port}`, stop: () => server.kill() };
};

const isUp = (url) =>
  fetch(`${url}/docs`).then(
    ({ ok }) => ok,
    () => false
  );

const untilUp = async (url, tries = 120) => {
  if (await isUp(url)) return;
  if (tries === 0) throw new Error(`${url} does not answer`);
  await wait(500);
  await untilUp(url, tries - 1);
};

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

const inTurn = (items, work) =>
  items.reduce(async (done, item) => [...(await done), await work(item)], Promise.resolve([]));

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
  await page.goto(`${url}/docs/scenes/${component}`, {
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

const checkAll = async (browser, url) => {
  const shares = Array.from({ length: pagesAtOnce }, (_, share) =>
    components.filter((_component, index) => index % pagesAtOnce === share)
  );
  const answers = await Promise.all(
    shares.map((share) => inTurn(share, (component) => checkComponent(browser, url, component)))
  );
  return answers.flat();
};

const everyPage = readdirSync(new URL('content/docs/', root))
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => `/docs/${file.replace(/\.mdx$/, '').replace(/^index$/, '')}`)
  .concat(everyComponent.map((component) => `/docs/scenes/${component}`));
const brokenPages = (url) =>
  inTurn(everyPage, async (page) => {
    const { ok, status } = await fetch(`${url}${page}`);
    return ok ? [] : [`${page} answers ${status}`];
  }).then((answers) => answers.flat());

const report = (faults) =>
  Object.entries(Object.groupBy(faults, ({ component, fault }) => `${component} / ${fault}`))
    .map(([what, found]) => `  ${what}, at ${found.map(({ width }) => width).join(', ')} px`)
    .join('\n');

const server = process.env.SITE ? { url: process.env.SITE, stop: () => undefined } : serve();
const run = async () => {
  await untilUp(server.url);
  const broken = await brokenPages(server.url);
  if (broken.length > 0) throw new Error(`these pages break:\n  ${broken.join('\n  ')}`);
  const browser = await chromium.launch(chrome);
  const answers = await checkAll(browser, server.url).finally(() => browser.close());
  const count = answers.reduce((sum, answer) => sum + answer.count, 0);
  const controls = answers.reduce((sum, answer) => sum + answer.controls, 0);
  const faults = answers.flatMap((answer) => answer.faults);
  if (count === 0) throw new Error('found no scenes to check');
  if (faults.length > 0) throw new Error(`these scenes break:\n${report(faults)}`);
  process.stdout.write(
    `${everyPage.length} pages answer, ${count} scenes hold at ${widths.length} widths, ${controls} controls show their focus\n`
  );
};

await run()
  .catch((error) => {
    process.stderr.write(`Scene widths: ${error.message}\n`);
    if (process.env.GITHUB_ACTIONS)
      process.stdout.write(
        `::error title=Scene widths::${error.message.slice(0, 3000).replaceAll('%', '%25').replaceAll('\n', '%0A')}\n`
      );
    process.exitCode = 1;
  })
  .finally(server.stop);
