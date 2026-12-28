import { useMediaQuery } from '@/registry/default/hooks/use-media-query';
import { Dialog } from '@/registry/default/ui/dialog';
import { Drawer } from '@/registry/default/ui/drawer';

export const Window = ({ children }: { children: React.ReactNode }) => {
  const isPhone = useMediaQuery('max-md');

  return isPhone ? <Drawer>{children}</Drawer> : <Dialog>{children}</Dialog>;
};
