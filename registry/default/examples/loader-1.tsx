import { Button } from '@/registry/default/ui/button';

export const Loader1 = () => (
  <div className="flex flex-wrap items-center gap-3">
    <Button loading>Save</Button>
    <Button variant="outline" loading>
      Refresh
    </Button>
  </div>
);
