export type ComponentPage = {
  title: string;
  description: string;
  slug: string;
  item: string | undefined;
  module: string | undefined;
  names: readonly string[];
};
export type FoundationPage = { title: string; description: string; slug: string };

export declare const frontmatter: (mdx: string) => { title: string; description: string };
export declare const installItem: (mdx: string) => string | undefined;
export declare const exportsOf: (source: string) => string[];
export declare const componentEntry: (entry: ComponentPage & { siteUrl: string }) => string;
export declare const componentsIndex: (
  entries: readonly ComponentPage[],
  siteUrl: string
) => string;
export declare const foundationsIndex: (
  pages: readonly FoundationPage[],
  siteUrl: string
) => string;
export declare const patternsIndex: (pages: readonly FoundationPage[], siteUrl: string) => string;
