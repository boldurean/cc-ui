import site from '@/registry/site.json';

// What a tab, a search result and a shared link show for a page.
export const siteName = 'CC UI';
export const siteDescription = 'React components, and the guidelines for using them well.';

const image = `${site.url}/og.png`;

export const pageTitle = (title?: string) =>
  title && title !== siteName ? `${title} – ${siteName}` : siteName;

export const absoluteUrl = (path: string) => `${site.url}${path}`;

// People search for a component together with what they build with, so a search result says both.
// On the page itself the component keeps its plain name.
type ComponentPage = { title: string; description: string; examples: number; inScenes: boolean };

export const componentTitle = ({ title, inScenes }: ComponentPage) =>
  pageTitle(`${title}${inScenes ? ' examples' : ''} for React and Tailwind`);

export const componentDescription = ({ title, description, examples, inScenes }: ComponentPage) =>
  inScenes
    ? `${title} in ${examples} real screens, built with React and Tailwind CSS. Look at each one working, then copy its code.`
    : `${description} Guidelines, props and ${examples} examples. Add it with the shadcn CLI.`;

// Facts for search engines, in the words of schema.org.
const dataScript = (data: Record<string, unknown>) => ({
  type: 'application/ld+json',
  children: JSON.stringify({ '@context': 'https://schema.org', ...data }),
});

// The path to a page, which a search result shows above its title.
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

// The name of the site, so a search result says CC UI and not cc-ui.dev.
export const siteData = dataScript({
  '@type': 'WebSite',
  name: siteName,
  url: absoluteUrl('/'),
  description: siteDescription,
});

// Addresses the site moved away from. Their pages redirect to the same path on the site.
const movedHosts = ['ui.boldurean.com'];

export const movedHostUrl = (href: string) => {
  const { host, pathname, search } = new URL(href);
  return movedHosts.includes(host) ? `${site.url}${pathname}${search}` : undefined;
};

// These describe the picture named just before them, so they always follow it.
const imageSize = [
  { property: 'og:image:width', content: '1200' },
  { property: 'og:image:height', content: '630' },
];

type Share = { title: string; description: string; path: string };

// A component has a picture of its own for shared links, drawn by scripts/link-pictures.mjs. Every
// other page keeps the one of the site.
export const pictureMeta = (component: { slug: string; title: string }) => {
  const picture = `${site.url}/og/${component.slug}.png`;
  return [
    { property: 'og:image', content: picture },
    ...imageSize,
    { property: 'og:image:alt', content: `${component.title}, a component of ${siteName}` },
    { name: 'twitter:image', content: picture },
  ];
};

export const shareMeta = ({ title, description, path }: Share) => [
  { title },
  { name: 'description', content: description },
  { property: 'og:title', content: title },
  { property: 'og:description', content: description },
  { property: 'og:url', content: absoluteUrl(path) },
  { name: 'twitter:title', content: title },
  { name: 'twitter:description', content: description },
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
