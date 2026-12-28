import { type ErrorComponentProps, Link, useHydrated } from '@tanstack/react-router';
import { type ReactNode, useEffect, useState } from 'react';
import { Brand } from '@/components/docs/brand';
import { isMissingFile, isNoAnswer, loadNewBuild } from '@/lib/new-build';
import { Button, buttonVariants } from '@/registry/default/ui/button';
import { useLoaderVisible } from '@/registry/default/ui/loader';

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

const DidNotLoad = () => (
  <Notice
    title="This page did not load"
    text="Check your connection and load it again. If it still does not work, open another page."
  >
    <Button onClick={reload}>Load it again</Button>
    <OpenDocs />
  </Notice>
);

const Loading = () =>
  useLoaderVisible(true) ? (
    <Notice
      title="Getting the new version"
      text="The site was updated a moment ago. This page loads again by itself in a few seconds."
    >
      <Button variant="outline" onClick={reload}>
        Load it now
      </Button>
    </Notice>
  ) : null;

const NewVersion = () => {
  useEffect(() => void loadNewBuild(window.location.href), []);

  return <Loading />;
};

const LoadedOnce = () => {
  const isClick = useHydrated();
  const [isLoading] = useState(() => isClick && loadNewBuild(window.location.href, 1));

  return isLoading ? <Loading /> : <DidNotLoad />;
};

export const PageError = ({ error }: ErrorComponentProps) => {
  if (isNoAnswer(error)) return <DidNotLoad />;
  if (isMissingFile(error) && navigator.onLine) return <NewVersion />;
  return <LoadedOnce />;
};

export const PartError = ({ error }: ErrorComponentProps) => {
  useEffect(() => {
    if (isMissingFile(error)) loadNewBuild(window.location.href);
  }, [error]);

  return null;
};
