// Types for changelog.mjs, which the registry build runs as plain Node.
export type ChangeRow = { date: string; change: string; pr?: number; notify?: true };
export type ChangelogSource = { title: string; slug: string; rows: readonly ChangeRow[] };

export declare const changeRows: (mdx: string) => ChangeRow[];
export declare const changeIds: (pages: readonly ChangelogSource[]) => {
  all: string[];
  notify: string[];
};
export declare const changelogPage: (pages: readonly ChangelogSource[]) => string;
export declare const mdxText: (text: string) => string;
