export const appName = 'CC UI';
export const docsRoute = '/docs';
export const changelogUrl = `${docsRoute}/changelog`;

// The public repository: the source, the issues and the bug form.
export const githubRepo = 'https://github.com/boldurean/cc-ui';
export const pullUrl = (pr: number | string) => `${githubRepo}/pull/${pr}`;

// The scenes page tells the window in a card that people came in, and the window takes the focus.
export const enterScene = 'cc-ui:enter-scene';
