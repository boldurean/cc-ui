// Types for counts.js, which the registry build runs as plain Node.
export type Counts = { components: number; scenes: number };

export declare const countsOf: (scenePages: readonly string[]) => Counts;
export declare const withCounts: (mdx: string, counts: Counts) => string;
