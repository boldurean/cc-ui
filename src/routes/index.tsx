import { createFileRoute, Link } from '@tanstack/react-router';
import { buttonVariants } from '@/registry/default/ui/button';
import { Loader } from '@/registry/default/ui/loader';

const Home = () => (
  <main className="flex min-h-dvh flex-1 flex-col items-center justify-center gap-6 px-4 py-16 text-center">
    <Loader label="CC UI" />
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
