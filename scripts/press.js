import { chromium } from 'playwright-core';
import { flows } from './press/flows.js';
import { handsOn } from './press/hands.js';
import { checkSite, chrome, sideBySide } from './site.js';

const pagesAtOnce = 4;
const patience = 5000;

const asked = process.argv.slice(2);
const chosen = asked.length > 0 ? flows.filter(({ name }) => asked.includes(name)) : flows;

const firstLine = ({ message }) => message.split('\n').at(0);

const inOrder = (steps) =>
  Object.entries(steps).reduce(
    async (before, [words, press]) => {
      const { count, fault } = await before;
      if (fault) return { count, fault };
      return press().then(
        () => ({ count: count + 1 }),
        (error) => ({ count, fault: `not true: ${words} (${firstLine(error)})` })
      );
    },
    Promise.resolve({ count: 0 })
  );

const pressThrough = async (browser, url, { name, path, steps }) => {
  const context = await browser.newContext({
    permissions: ['clipboard-read', 'clipboard-write'],
    viewport: { height: 800, width: 1280 },
  });
  const page = await context.newPage();
  page.setDefaultTimeout(patience);
  const crashes = [];
  page.on('pageerror', (error) => crashes.push(firstLine(error)));
  const hands = handsOn(page);
  await page.goto(`${url}${path}`, { timeout: 60_000, waitUntil: 'networkidle' });
  await hands.comesAlive();
  const { count, fault } = await inOrder(steps({ ...hands, page }));
  await context.close();
  return { count, faults: [fault, ...crashes].filter(Boolean).map((words) => `${name}: ${words}`) };
};

const run = async (url) => {
  const browser = await chromium.launch(chrome);
  const press = (flow) => pressThrough(browser, url, flow);
  const answers = await sideBySide(chosen, pagesAtOnce, press).finally(() => browser.close());
  const faults = answers.flatMap((answer) => answer.faults);
  if (answers.length === 0) throw new Error('found nothing to press');
  if (faults.length > 0) throw new Error(`these do not work:\n  ${faults.join('\n  ')}`);
  const count = answers.reduce((sum, answer) => sum + answer.count, 0);
  return `${answers.length} pages pressed through, ${count} things work`;
};

await checkSite({ name: 'Press', port: 4178, run });
