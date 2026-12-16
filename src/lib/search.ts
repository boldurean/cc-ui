import type { SortedResult } from 'fumadocs-core/search';

// What the search of the docs reads, and the order it answers in. The engine counts how often a
// word stands on a page, so the page named Input came after every page that talks about inputs.

type Content = { content: string; heading?: string; table?: string };

// `<button>` in backticks is a word of the text, so only what stands outside of them goes.
const withoutTags = (text: string) =>
  text
    .replace(/(`[^`]*`)|<\/?[A-Za-z][^<>]*>/g, (_, code?: string) => code ?? ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** The text of a page as people read it: no JSX tags, and nothing left of a line that was only code. */
export const readableContents = <T extends Content>(contents: readonly T[]): T[] =>
  contents
    .map((item) => ({ ...item, content: withoutTags(item.content) }))
    .filter(({ content }) => content.length > 0);

type Group = { page: SortedResult; hits: SortedResult[] };

// The engine answers with a flat list: a page, then what it found on that page.
const groupsOf = (results: readonly SortedResult[]): Group[] =>
  results.reduce<Group[]>((groups, result) => {
    if (result.type === 'page') return [...groups, { page: result, hits: [] }];
    const last = groups.at(-1);
    return last ? [...groups.slice(0, -1), { ...last, hits: [...last.hits, result] }] : groups;
  }, []);

const asWords = (text: string) => text.toLowerCase().trim().replace(/\s+/g, ' ');

const byName = 3;

// How well a page answers the query, best first: its name, its name starts with it, a word of its
// name does, a heading says it, or only the text talks about it.
const rankOf = ({ page, hits }: Group, query: string) => {
  const name = asWords(page.content);
  const checks = [
    name === query,
    name.startsWith(query),
    name.includes(` ${query}`),
    hits.some(({ type, content }) => type === 'heading' && asWords(content).includes(query)),
  ];
  const rank = checks.indexOf(true);
  return rank < 0 ? checks.length : rank;
};

// Of two names that fit, the shorter one is closer: for "inp", Input before Input group scenes.
const extraLetters = ({ page, rank }: Group & { rank: number }) =>
  rank < byName ? page.content.length : 0;

const hitsPerPage = 3;
const most = 40;

/** Puts the pages people ask for by name on top, and keeps one page from filling the list. */
export const bestFirst = (results: readonly SortedResult[], query: string): SortedResult[] => {
  const asked = asWords(query);
  return groupsOf(results)
    .map((group) => ({ ...group, rank: rankOf(group, asked) }))
    .toSorted((a, b) => a.rank - b.rank || extraLetters(a) - extraLetters(b))
    .flatMap(({ page, hits }) => [page, ...hits.slice(0, hitsPerPage)])
    .slice(0, most);
};
