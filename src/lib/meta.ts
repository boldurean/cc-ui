import site from '@/registry/site.json';

export const siteName = 'CC UI';
export const siteDescription =
  'A design system for React, in code you own. Components, the rules for using them well, and scenes from real work.';

const pictureOf = (name: string) => `${site.url}${site.pictures}/${name}.png`;
const image = pictureOf('site');

export const pageTitle = (title?: string) =>
  title && title !== siteName ? `${title} – ${siteName}` : siteName;

export const absoluteUrl = (path: string) => `${site.url}${path}`;
export const iconAt = (file: string) => `${site.icons}/${file}`;

type ComponentPage = { title: string; description: string; examples: number; inScenes: boolean };

export const componentTitle = ({ title, inScenes }: ComponentPage) =>
  pageTitle(`React ${title} ${inScenes ? 'examples' : 'component'}`);

export const componentShare = ({ title, description, examples, inScenes }: ComponentPage) =>
  inScenes
    ? {
        title: pageTitle(`${title} examples`),
        description: `${title} in ${examples} real screens.`,
      }
    : { title: pageTitle(title), description };

export const componentDescription = ({ title, description, examples, inScenes }: ComponentPage) =>
  inScenes
    ? `${title} in ${examples} real screens, built with React and Tailwind CSS. Look at each one working, then copy its code.`
    : `${description} Built with React and Tailwind CSS. ${examples} examples, added with the shadcn CLI.`;

const dataScript = (data: Record<string, unknown>) => ({
  type: 'application/ld+json',
  children: JSON.stringify({ '@context': 'https://schema.org', ...data }),
});

type Crumb = { name: string; path: string };

export const breadcrumbs = (crumbs: readonly Crumb[]) =>
  dataScript({
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  });

export const siteData = dataScript({
  '@type': 'WebSite',
  name: siteName,
  url: absoluteUrl('/'),
  description: siteDescription,
});

const movedHosts = ['ui.boldurean.com'];

export const movedHostUrl = (href: string) => {
  const { host, pathname, search } = new URL(href);
  return movedHosts.includes(host) ? `${site.url}${pathname}${search}` : undefined;
};

const imageSize = [
  { property: 'og:image:width', content: '1200' },
  { property: 'og:image:height', content: '630' },
];

type Words = { title: string; description: string };
type Share = Words & { path: string; share?: Words };

export const pictureMeta = (component: { slug: string; title: string }) => {
  const picture = pictureOf(component.slug);
  return [
    { property: 'og:image', content: picture },
    ...imageSize,
    { property: 'og:image:alt', content: `${component.title}, a component of ${siteName}` },
    { name: 'twitter:image', content: picture },
  ];
};

export const shareMeta = ({ title, description, path, share = { title, description } }: Share) => [
  { title },
  { name: 'description', content: description },
  { property: 'og:title', content: share.title },
  { property: 'og:description', content: share.description },
  { property: 'og:url', content: absoluteUrl(path) },
  { name: 'twitter:title', content: share.title },
  { name: 'twitter:description', content: share.description },
];

export const siteMeta = [
  { property: 'og:site_name', content: siteName },
  { property: 'og:type', content: 'website' },
  { property: 'og:image', content: image },
  ...imageSize,
  { property: 'og:image:alt', content: `${siteName}: ${siteDescription}` },
  { name: 'twitter:card', content: 'summary_large_image' },
  { name: 'twitter:image', content: image },
];
