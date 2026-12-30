import { createFileRoute, getRouteApi } from '@tanstack/react-router';
import { createElement, Suspense, useEffect, useSyncExternalStore } from 'react';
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
  const control = document.elementFromPoint(x, y)?.closest<HTMLElement>('a, button, label, [role]');
  const field = document.elementFromPoint(x, y)?.closest<HTMLElement>('input, textarea');
  return field ? field.focus() : control?.click();
};

const isOutside = () => !document.hasFocus();

const openAsPicture = () => {
  const { focus } = HTMLElement.prototype;
  const handleEnter = (event: Event) => {
    const { detail: spot } = event as CustomEvent<Spot | null>;
    return spot ? pressAt(spot) : goIn();
  };
  const leaveToThePage = (event: Event) => isOutside() && event.stopImmediatePropagation();

  if (window.frameElement) {
    HTMLElement.prototype.focus = new Proxy(focus, {
      apply: (target, element, options) =>
        isOutside() ? undefined : Reflect.apply(target, element, options),
    });
  }
  window.addEventListener(enterScene, handleEnter);
  window.addEventListener('wheel', leaveToThePage, { capture: true });
  press();

  return () => {
    HTMLElement.prototype.focus = focus;
    window.removeEventListener(enterScene, handleEnter);
    window.removeEventListener('wheel', leaveToThePage, { capture: true });
  };
};

const windowStyles = `
html { overflow: hidden; scrollbar-gutter: auto; }
[data-slot$='-backdrop'] { background: rgb(0 0 0 / 14%); backdrop-filter: none; }
[data-slot$='-trigger'][data-popup-open]:not([role='combobox']) { visibility: hidden; }
`;

const scrollsWithThePage = `
* { overscroll-behavior: auto !important; }
[data-slot='scroll-area-viewport'] { overflow: hidden !important; }
`;

const onFocusChange = (tell: () => void) => {
  window.addEventListener('focus', tell);
  window.addEventListener('blur', tell);
  return () => {
    window.removeEventListener('focus', tell);
    window.removeEventListener('blur', tell);
  };
};

const OpenedBody = () => {
  const isAsleep = useSyncExternalStore(onFocusChange, isOutside, () => true);
  useEffect(openAsPicture, []);

  return (
    <div className="flex min-h-dvh items-center justify-center p-4">
      <style>{windowStyles}</style>
      {isAsleep ? <style>{scrollsWithThePage}</style> : null}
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
