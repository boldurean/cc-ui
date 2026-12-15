import type { CSSProperties } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { markDots, restOpacity } from '@/components/docs/brand-mark';
import { cn } from 'cn';

// Where each dot starts in the shimmer's five steps of 3 s. Every step dims two dots, never the two
// that were dim before, and the cycle opens on the mark at rest. The last dot is the link, so it
// has no step and never dims.
const shimmerSteps = [1, 0, 3, 2, 4];

const dots = markDots.slice(0, -1).map(({ key }, index) => ({
  key,
  dim: restOpacity.at(index) !== 1,
  style: { '--dot-delay': `${(shimmerSteps.at(index) ?? 0) * -3}s` } as CSSProperties,
}));

// The outer span steps back while the link has the pointer or the focus. The inner one shimmers.
const Dot = ({ dim, style }: { dim: boolean; style: CSSProperties }) => (
  <span
    aria-hidden="true"
    className="size-(--dot) transition-opacity duration-200 ease-out group-has-[a:focus-visible]/dots:opacity-30 group-has-[a:hover]/dots:opacity-30"
  >
    <span
      style={style}
      className={cn(
        'block size-full rounded-full bg-white motion-safe:animate-home-dot',
        dim && 'opacity-24'
      )}
    />
  </span>
);

const DocsDot = () => (
  <Link
    to="/docs/$"
    params={{ _splat: '' }}
    className="flex size-(--dot) flex-col items-center justify-center gap-[0.3em] rounded-full bg-white text-center text-[length:max(15px,calc(var(--dot)*0.094))] leading-[1.2] font-semibold tracking-[-0.01em] text-cobalt outline-none transition-[scale] duration-200 ease-out hover:scale-106 focus-visible:ring-4 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-cobalt active:scale-97 motion-reduce:transition-none"
  >
    <span className="max-w-[78%]">Open the docs</span>
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-[1.1em]"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  </Link>
);

// The screen is the mark: the tile in Cobalt, its six dots as large as they fit, and the last dot
// opens the docs. The name, the dots and the sentence are one block in the middle, and every size in
// it comes from the dot, so nothing drifts to a corner on a large screen. The dot is as wide as the
// screen allows, or as tall as leaves room for the name and the sentence. On a phone the mark stands
// up, two dots wide and three tall, so the dots stay big enough to read and to press.
const dotSize = [
  '[--dot:max(5.5rem,min(36vw,(100dvh-12.5rem)/4.6))]',
  'sm:[--dot:max(5.5rem,min(22vw,(100dvh-6rem)/3.75,(100dvh-13rem)/3.2))]',
];

const Home = () => (
  <main
    data-home=""
    className={cn(
      'flex min-h-dvh flex-1 items-center justify-center bg-cobalt p-6 text-white sm:p-12',
      dotSize
    )}
  >
    <div className="flex flex-col gap-[calc(var(--dot)*0.4)]">
      <h1 className="text-[length:max(1.5rem,calc(var(--dot)*0.13))] leading-[1.2] font-semibold tracking-[-0.02em]">
        CC UI
      </h1>
      <div className="group/dots grid grid-cols-[repeat(2,var(--dot))] gap-[calc(var(--dot)*0.4)] sm:grid-cols-[repeat(3,var(--dot))]">
        {dots.map(({ key, dim, style }) => (
          <Dot key={key} dim={dim} style={style} />
        ))}
        <DocsDot />
      </div>
      <div className="w-0 min-w-full">
        <p className="max-w-[26em] text-[length:max(1rem,calc(var(--dot)*0.074))] leading-normal text-white/85">
          React components, and the guidelines for using them well. Copy them into your app with the
          shadcn CLI, then make them yours.
        </p>
      </div>
    </div>
  </main>
);

export const Route = createFileRoute('/')({
  component: Home,
});
