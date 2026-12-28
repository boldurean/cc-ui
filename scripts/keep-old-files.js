import { existsSync, readdirSync, writeFileSync } from 'node:fs';

const site = 'https://cc-ui.dev';
const listName = 'releases.json';
const keptReleases = 10;
const atOnce = 40;
const timeoutMs = 30_000;

export const toReleases = (list) =>
  (Array.isArray(list) ? list : [])
    .filter((files) => Array.isArray(files))
    .map((files) => files.filter((name) => typeof name === 'string' && /^\w[\w.-]*$/.test(name)));

export const nextReleases = (files, earlier) => [files, ...earlier].slice(0, keptReleases);

export const filesToGet = ([files, ...earlier]) => {
  const have = new Set(files);
  return [...new Set(earlier.flat())].filter((name) => !have.has(name));
};

export const withoutLost = (releases, lost) => {
  const gone = new Set(lost);
  return releases.map((files) => files.filter((name) => !gone.has(name)));
};

const get = async (path) => {
  const response = await fetch(`${site}/${path}`, { signal: AbortSignal.timeout(timeoutMs) });
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response;
};

const warn = (text) => console.warn(`::warning::${text}`);

const readEarlier = async () => {
  try {
    return toReleases(await (await get(listName)).json());
  } catch (error) {
    warn(`No list of earlier releases, so their files are not kept. ${error.message}`);
    return [];
  }
};

const saveTo = (folder) => async (name) => {
  try {
    const file = await (await get(`assets/${name}`)).bytes();
    writeFileSync(`${folder}/${name}`, file);
    return [];
  } catch {
    return [name];
  }
};

const turnsOf = (names) =>
  Array.from({ length: Math.ceil(names.length / atOnce) }, (_, turn) =>
    names.slice(turn * atOnce, (turn + 1) * atOnce)
  );

const saveAll = (names, save) =>
  turnsOf(names).reduce(async (before, turn) => {
    const lost = await before;
    return [...lost, ...(await Promise.all(turn.map(save))).flat()];
  }, Promise.resolve([]));

const keepOldFiles = async (output) => {
  const folder = `${output}/assets`;
  if (!existsSync(folder)) throw new Error(`Build the site first: there is no ${folder}`);

  const releases = nextReleases(readdirSync(folder), await readEarlier());
  const names = filesToGet(releases);
  const lost = await saveAll(names, saveTo(folder));

  writeFileSync(`${output}/${listName}`, JSON.stringify(withoutLost(releases, lost)));
  if (lost.length > 0) warn(`${lost.length} files of earlier releases did not come.`);
  console.log(
    `Kept ${names.length - lost.length} files of ${releases.length - 1} earlier releases.`
  );
};

if (import.meta.main) await keepOldFiles('.cloudflare/output/v1/workers/default/assets');
