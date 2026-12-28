import { spawn } from 'node:child_process';
import { setTimeout as wait } from 'node:timers/promises';

const root = new URL('../', import.meta.url);

const { CHROME_PATH: executablePath } = process.env;
export const chrome = executablePath ? { executablePath } : { channel: 'chrome' };

export const inTurn = (items, work) =>
  items.reduce(async (done, item) => [...(await done), await work(item)], Promise.resolve([]));

export const sideBySide = async (items, lanes, work) => {
  const shares = Array.from({ length: lanes }, (_, lane) =>
    items.filter((_item, index) => index % lanes === lane)
  );
  const answers = await Promise.all(shares.map((share) => inTurn(share, work)));
  return answers.flat();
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

const serve = (port) => {
  const server = spawn(
    'node_modules/.bin/vite',
    ['preview', '--port', String(port), '--strictPort'],
    { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] }
  );
  return { url: `http://localhost:${port}`, stop: () => server.kill() };
};

const forGitHub = (name, message) =>
  `::error title=${name}::${message.slice(0, 3000).replaceAll('%', '%25').replaceAll('\n', '%0A')}\n`;

export const checkSite = async ({ name, port, run }) => {
  const server = process.env.SITE ? { url: process.env.SITE, stop: () => undefined } : serve(port);
  await untilUp(server.url)
    .then(() => run(server.url))
    .then((words) => process.stdout.write(`${words}\n`))
    .catch((error) => {
      process.stderr.write(`${name}: ${error.message}\n`);
      if (process.env.GITHUB_ACTIONS) process.stdout.write(forGitHub(name, error.message));
      process.exitCode = 1;
    })
    .finally(server.stop);
};
