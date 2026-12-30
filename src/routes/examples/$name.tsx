import { createFileRoute, getRouteApi } from '@tanstack/react-router';
import { createElement, Suspense, useEffect } from 'react';
import { useExample } from '@/components/docs/kit/sources';
import { enterScene, type Spot } from '@/lib/shared';

const routeApi = getRouteApi('/examples/$name');

const ExampleBody = () => {
  const { name } = routeApi.useParams();
  const example = useExample(name);
  if (!example) return <p className="p-6 text-sm text-muted-foreground">Unknown example: {name}</p>;
  return createElement(example.component);
};

const press = () =>
  document
    .querySelector<HTMLElement>(
      ['dialog', 'alert-dialog', 'sheet', 'drawer', 'image-viewer']
        .map((part) => `[data-slot=${part}-trigger]`)
        .join()
    )
    ?.click();

const goIn = () => {
  const popup = document.querySelector<HTMLElement>('[role=dialog], [role=alertdialog]');
  return popup ? popup.focus() : press();
};

const pressAt = ({ x, y }: Spot) => {
  const control = document
    .elementFromPoint(x, y)
    ?.closest<HTMLElement>('a, button, input, textarea, label, [role], [tabindex]');
  control?.focus();
  control?.click();
};

const openAsPicture = () => {
  const { focus } = HTMLElement.prototype;
  const handleEnter = (event: Event) => {
    const { detail: spot } = event as CustomEvent<Spot | null>;
    HTMLElement.prototype.focus = focus;
    return spot ? pressAt(spot) : goIn();
  };

  if (window.frameElement?.hasAttribute('inert')) HTMLElement.prototype.focus = () => undefined;
  window.addEventListener(enterScene, handleEnter);
  press();

  return () => {
    HTMLElement.prototype.focus = focus;
    window.removeEventListener(enterScene, handleEnter);
  };
};

const windowStyles = `
html { overflow: hidden; scrollbar-gutter: auto; }
[data-slot$='-backdrop'] { background: rgb(0 0 0 / 14%); backdrop-filter: none; }
[data-slot$='-trigger'][data-popup-open]:not([role='combobox']) { visibility: hidden; }
`;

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
  head: () => ({ meta: [{ name: 'robots', content: 'noindex, indexifembedded' }] }),
});
