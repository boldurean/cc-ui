import { Button } from '@/registry/default/ui/button';
import { toastManager } from '@/registry/default/ui/toast';

const notifySent = () =>
  toastManager.add({
    title: 'Order sent',
    description: 'Order 4821 is on its way to the supplier.',
    type: 'success',
  });

export const SendOrder = () => <Button onClick={notifySent}>Send order</Button>;
