import { Toggle } from '@/registry/default/ui/toggle';

export const ToggleVariants = () => (
  <div className="flex flex-wrap items-center justify-center gap-3">
    <Toggle>Pinned</Toggle>
    <Toggle variant="outline">Only late</Toggle>
  </div>
);
