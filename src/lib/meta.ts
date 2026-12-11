import site from '@/registry/site.json';

// What a tab, a search result and a shared link show for a page.
export const siteName = 'CC UI';
export const siteDescription = 'React components, and the guidelines for using them well.';

const image = `${site.url}/og.png`;

export const pageTitle = (title?: string) =>
  title && title !== siteName ? `${title} – ${siteName}` : siteName;

export const absoluteUrl = (path: string) => `${site.url}${path}`;

// Addresses the site moved away from. Their pages redirect to the same path on the site.
const movedHosts = ['ui.boldurean.com'];

export const movedHostUrl = (href: string) => {
  const { host, pathname, search } = new URL(href);
  return movedHosts.includes(host) ? `${site.url}${pathname}${search}` : undefined;
};

type Share = { title: string; description: string; path: string };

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
  { property: 'og:image:width', content: '1200' },
  { property: 'og:image:height', content: '630' },
  { property: 'og:image:alt', content: `${siteName}: ${siteDescription}` },
  { name: 'twitter:card', content: 'summary_large_image' },
  { name: 'twitter:image', content: image },
];
