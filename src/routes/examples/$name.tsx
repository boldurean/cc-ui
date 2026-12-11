import { createFileRoute, getRouteApi } from '@tanstack/react-router';
import { createElement } from 'react';
import { exampleComponent } from '@/components/docs/kit/sources';

// One example on its own page, for examples that need a whole window, such as a sidebar. The
// docs show it in an iframe, so its fixed parts, its height and its shortcuts stay inside.
const routeApi = getRouteApi('/examples/$name');

const ExamplePage = () => {
  const { name } = routeApi.useParams();
  const Component = exampleComponent(name);
  if (!Component)
    return <p className="p-6 text-sm text-muted-foreground">Unknown example: {name}</p>;
  return createElement(Component);
};

export const Route = createFileRoute('/examples/$name')({ component: ExamplePage });
