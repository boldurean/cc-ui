import type { SortedResult } from 'fumadocs-core/search';
import { isAlsoCalled, otherNamesOf } from '@/lib/other-names';

type Content = { content: string; heading?: string; table?: string };

const withoutTags = (text: string) =>
  text
    .replace(/(`[^`]*`)|<\/?[A-Za-z][^<>]*>/g, (_, code?: string) => code ?? ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const readableContents = <T extends Content>(contents: readonly T[]): T[] =>
  contents
    .map((item) => ({ ...item, content: withoutTags(item.content) }))
    .filter(({ content }) => content.length > 0);

type Group = { page: SortedResult; hits: SortedResult[] };

const groupsOf = (results: readonly SortedResult[]): Group[] =>
  results.reduce<Group[]>((groups, result) => {
    if (result.type === 'page') return [...groups, { page: result, hits: [] }];
    const last = groups.at(-1);
    return last ? [...groups.slice(0, -1), { ...last, hits: [...last.hits, result] }] : groups;
  }, []);

const asWords = (text: string) => text.toLowerCase().trim().replace(/\s+/g, ' ');

const byName = 5;

const rankOf = ({ page, hits }: Group, query: string) => {
  const name = asWords(page.content);
  const others = otherNamesOf(page.url).map(asWords);
  const checks = [
    name === query,
    others.includes(query),
    name.startsWith(query),
    others.some((other) => other.startsWith(query)),
    name.includes(` ${query}`),
    hits.some(({ type, content }) => type === 'heading' && asWords(content).includes(query)),
  ];
  const rank = checks.indexOf(true);
  return rank < 0 ? checks.length : rank;
};

const extraLetters = ({ page, rank }: Group & { rank: number }) =>
  rank < byName ? page.content.length : 0;

const otherNamesFirst = (hits: readonly SortedResult[]) =>
  hits.toSorted((a, b) => Number(isAlsoCalled(b.content)) - Number(isAlsoCalled(a.content)));

const hitsPerPage = 3;
const most = 40;

export const bestFirst = (results: readonly SortedResult[], query: string): SortedResult[] => {
  const asked = asWords(query);
  return groupsOf(results)
    .map((group) => ({ ...group, rank: rankOf(group, asked) }))
    .toSorted((a, b) => a.rank - b.rank || extraLetters(a) - extraLetters(b))
    .flatMap(({ page, hits }) => [page, ...otherNamesFirst(hits).slice(0, hitsPerPage)])
    .slice(0, most);
};
