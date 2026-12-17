// Puts the files of the last releases next to the new ones, between the build and the upload. Their
// names change with every release, and Cloudflare serves only the files of the newest one. So a page
// that was open before the release would ask for files that are gone. The site carries a list of its
// releases, and this script takes the older files from the site itself.
// When something does not come, it says so and the release goes on without it: the page then loads
// itself again, see src/lib/new-build.ts.
import { existsSync, readdirSync, writeFileSync } from 'node:fs';

const site = 'https://cc-ui.dev';
const listName = 'releases.json';
const keptReleases = 10;
const atOnce = 40;
const timeoutMs = 30_000;

/** The releases in the list of the site, each with the names of its files. It comes over the
 *  network and the names become paths, so only plain file names get through. */
export const toReleases = (list) =>
  (Array.isArray(list) ? list : [])
    .filter((files) => Array.isArray(files))
    .map((files) => files.filter((name) => typeof name === 'string' && /^\w[\w.-]*$/.test(name)));

/** The list for the new release: its own files first, then the releases before it. */
export const nextReleases = (files, earlier) => [files, ...earlier].slice(0, keptReleases);

/** The files of earlier releases that the new one does not have, each one once. */
export const filesToGet = ([files, ...earlier]) => {
  const have = new Set(files);
  return [...new Set(earlier.flat())].filter((name) => !have.has(name));
};

/** The list without the files that did not come. */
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

// Gives back the name of a file that did not come.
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
