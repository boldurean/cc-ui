import { type ErrorComponentProps, Link } from '@tanstack/react-router';
import { type ReactNode, useEffect } from 'react';
import { Brand } from '@/components/docs/brand';
import { isMissingFile, loadNewBuild } from '@/lib/new-build';
import { Button, buttonVariants } from '@/registry/default/ui/button';
import { useLoaderVisible } from '@/registry/default/ui/loader';

// The screens that stand in place of a page.
type NoticeProps = { title: string; text: string; children: ReactNode };

const Notice = ({ title, text, children }: NoticeProps) => (
  <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
    <Brand />
    <h1 className="text-2xl font-semibold text-foreground">{title}</h1>
    <p className="max-w-sm text-base text-balance text-muted-foreground">{text}</p>
    <div className="flex flex-wrap justify-center gap-2">{children}</div>
  </main>
);

const OpenDocs = () => (
  <Link to="/docs/$" params={{ _splat: '' }} className={buttonVariants({ variant: 'outline' })}>
    Open the docs
  </Link>
);

const reload = () => window.location.reload();

export const NotFound = () => (
  <Notice
    title="This page does not exist"
    text="The link may be old, or the page has moved. Every component is listed in the docs."
  >
    <OpenDocs />
  </Notice>
);

// The first try comes at once, so the words show only when it takes longer.
const NewVersion = () => {
  useEffect(() => void loadNewBuild(window.location.href), []);

  return useLoaderVisible(true) ? (
    <Notice
      title="Getting the new version"
      text="The site was updated a moment ago. This page loads again by itself in a few seconds."
    >
      <Button variant="outline" onClick={reload}>
        Load it now
      </Button>
    </Notice>
  ) : null;
};

/** Stands in place of a page that broke. When only a file of another release is gone, it loads the
 *  page again. */
export const PageError = ({ error }: ErrorComponentProps) =>
  isMissingFile(error) && navigator.onLine ? (
    <NewVersion />
  ) : (
    <Notice
      title="This page did not load"
      text="Check your connection and load it again. If it still does not work, open another page."
    >
      <Button onClick={reload}>Load it again</Button>
      <OpenDocs />
    </Notice>
  );

/** The same for a part that people open on the page, such as the search. The page stays. */
export const PartError = ({ error }: ErrorComponentProps) => {
  useEffect(() => {
    if (isMissingFile(error)) loadNewBuild(window.location.href);
  }, [error]);

  return null;
};
