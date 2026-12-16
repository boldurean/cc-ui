import { createFileRoute, Link } from '@tanstack/react-router';
import { GlassMark } from '@/components/brand/glass-mark';
import { absoluteUrl, shareMeta, siteData, siteDescription, siteName } from '@/lib/meta';
import { buttonVariants } from '@/registry/default/ui/button';

// One calm screen: the mark in glass, the name, one sentence and the way in. The mark grows with the
// screen and the words stay right under it, so nothing drifts apart.
const Home = () => (
  <main
    data-home=""
    className="flex min-h-dvh flex-1 flex-col items-center justify-center gap-6 bg-background p-6 text-center"
  >
    <GlassMark className="size-[min(44vw,max(6rem,28dvh),24rem)]" />
    <h1 className="pt-4 text-[44px] leading-12 font-semibold tracking-[-0.025em] text-foreground">
      CC UI
    </h1>
    <p className="max-w-md text-base text-muted-foreground">
      React components, and the guidelines for using them well. Copy them into your app with the
      shadcn CLI, then make them yours.
    </p>
    <Link to="/docs/$" params={{ _splat: '' }} className={buttonVariants({ size: 'lg' })}>
      Open the docs
    </Link>
  </main>
);

export const Route = createFileRoute('/')({
  component: Home,
  head: () => ({
    meta: shareMeta({
      title: `${siteName} – React and Tailwind components with guidelines`,
      description: `${siteDescription} Copy them into your app with the shadcn CLI, then make them yours.`,
      path: '/',
    }),
    links: [{ rel: 'canonical', href: absoluteUrl('/') }],
    scripts: [siteData],
  }),
});
