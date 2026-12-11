import type { CSSProperties } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import blueprint from '@/plotter/mark/mark-blueprint.hero.animated.svg?url';
import { buttonVariants } from '@/registry/default/ui/button';

// The whole screen is drafting paper: a 24 px grid, every fourth line a little stronger. The
// lines take the text color, so they follow the theme.
const line = (strength: string, direction: string) =>
  `linear-gradient(to ${direction}, color-mix(in srgb, var(--foreground) ${strength}, transparent) 1px, transparent 1px)`;

const draftingPaper: CSSProperties = {
  backgroundImage: [
    line('7%', 'right'),
    line('7%', 'bottom'),
    line('3.5%', 'right'),
    line('3.5%', 'bottom'),
  ].join(', '),
  backgroundSize: '96px 96px, 96px 96px, 24px 24px, 24px 24px',
  backgroundPosition: 'center',
};

// The Plotter drawing shows how the mark is built and draws itself in on a loop. With reduced
// motion it holds the finished drawing. Dark mode inverts it, as the docs heroes do.
const Home = () => (
  <main
    style={draftingPaper}
    className="flex min-h-dvh flex-1 flex-col items-center justify-center gap-6 px-4 py-12 text-center"
  >
    <img
      src={blueprint}
      alt=""
      width={560}
      height={440}
      className="-my-10 w-full max-w-140 dark:hue-rotate-180 dark:invert"
    />
    <h1 className="text-4xl font-semibold text-foreground">CC UI</h1>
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
});
