export type Release = readonly string[];

export const toReleases: (list: unknown) => string[][];
export const nextReleases: (files: Release, earlier: readonly Release[]) => Release[];
export const filesToGet: (releases: readonly Release[]) => string[];
export const withoutLost: (releases: readonly Release[], lost: readonly string[]) => string[][];
