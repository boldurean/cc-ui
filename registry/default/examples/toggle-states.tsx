import { Toggle } from '@/registry/default/ui/toggle';

export const ToggleStates = () => (
  <div className="flex flex-wrap items-center justify-center gap-3">
    <Toggle variant="outline">Off</Toggle>
    <Toggle defaultPressed variant="outline">
      On
    </Toggle>
    <Toggle disabled variant="outline">
      Off, disabled
    </Toggle>
    <Toggle defaultPressed disabled variant="outline">
      On, disabled
    </Toggle>
  </div>
);
