import { Button } from '@/registry/default/ui/button';

export const SaveButton = ({ saving }: { saving: boolean }) => (
  <Button type="submit" loading={saving}>
    Save
  </Button>
);
