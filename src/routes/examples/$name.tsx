import { createFileRoute, getRouteApi } from '@tanstack/react-router';
import { createElement, Suspense, use, useEffect } from 'react';
import { loadExampleComponent } from '@/components/docs/kit/sources';
import { enterScene } from '@/lib/shared';

// One example on its own page, for examples that need a whole window, such as a sidebar. The
// docs show it in an iframe, so its fixed parts, its height and its shortcuts stay inside.
const routeApi = getRouteApi('/examples/$name');

const ExampleBody = () => {
  const { name } = routeApi.useParams();
  const Component = use(loadExampleComponent(name));
  if (!Component)
    return <p className="p-6 text-sm text-muted-foreground">Unknown example: {name}</p>;
  return createElement(Component);
};

const press = () =>
  document
    .querySelector<HTMLElement>(
      ['dialog', 'alert-dialog', 'sheet', 'drawer']
        .map((part) => `[data-slot=${part}-trigger]`)
        .join()
    )
    ?.click();

const enter = () => {
  const popup = document.querySelector<HTMLElement>('[role=dialog], [role=alertdialog]');
  return popup ? popup.focus() : press();
};

// A dialog takes the focus as it opens, and from inside a frame that pulls it out of the page
// around. So while the frame is inert nothing here takes the focus, until that page says that
// people came in.
const openAsPicture = () => {
  const { focus } = HTMLElement.prototype;
  const handleEnter = () => {
    HTMLElement.prototype.focus = focus;
    enter();
  };

  if (window.frameElement?.hasAttribute('inert')) HTMLElement.prototype.focus = () => undefined;
  window.addEventListener(enterScene, handleEnter);
  press();

  return () => {
    HTMLElement.prototype.focus = focus;
    window.removeEventListener(enterScene, handleEnter);
  };
};

// A picture of a window needs no scroll bar, and a lighter ground than a whole screen does. The
// button that opened it would look out from behind a sheet.
const windowStyles = `
html { overflow: hidden; scrollbar-gutter: auto; }
[data-slot$='-backdrop'] { background: rgb(0 0 0 / 14%); backdrop-filter: none; }
[data-slot$='-trigger'][data-popup-open]:not([role='combobox']) { visibility: hidden; }
`;

// The scenes page shows a dialog or a sheet the way people meet it: already open.
const OpenedBody = () => {
  useEffect(openAsPicture, []);

  return (
    <div className="flex min-h-dvh items-center justify-center p-4">
      <style>{windowStyles}</style>
      <ExampleBody />
    </div>
  );
};

const ExamplePage = () => {
  const { open } = routeApi.useSearch();

  return <Suspense>{open ? <OpenedBody /> : <ExampleBody />}</Suspense>;
};

export const Route = createFileRoute('/examples/$name')({
  validateSearch: ({ open }): { open?: boolean } => (open === true ? { open } : {}),
  component: ExamplePage,
  // A single example means little on its own, so a search leaves it out. As a part of the page that
  // frames it, it still counts.
  head: () => ({ meta: [{ name: 'robots', content: 'noindex, indexifembedded' }] }),
});
