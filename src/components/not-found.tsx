import { Link } from '@tanstack/react-router';
import { Brand } from '@/components/docs/brand';
import { buttonVariants } from '@/registry/default/ui/button';

export const NotFound = () => (
  <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
    <Brand />
    <h1 className="text-2xl font-semibold text-foreground">This page does not exist</h1>
    <p className="max-w-sm text-base text-muted-foreground">
      The link may be old, or the page has moved. Every component is listed in the docs.
    </p>
    <Link to="/docs/$" params={{ _splat: '' }} className={buttonVariants({ variant: 'outline' })}>
      Open the docs
    </Link>
  </main>
);
