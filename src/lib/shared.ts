export const appName = 'CC UI';
export const docsRoute = '/docs';
export const changelogUrl = `${docsRoute}/changelog`;

export const githubRepo = 'https://github.com/boldurean/cc-ui';
export const pullUrl = (pr: number | string) => `${githubRepo}/pull/${pr}`;

export const enterScene = 'cc-ui:enter-scene';
export type Spot = { x: number; y: number };

export const slugOf = (name: string) => name.toLowerCase().replaceAll(' ', '-');
