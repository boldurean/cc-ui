import { z } from 'zod';

export const order = z
  .object({
    part: z.string().nullable().pipe(z.string('Pick a part')),
    pieces: z.number().nullable().pipe(z.number('How many?').min(1, 'At least 1')),
    isPickup: z.boolean(),
    phone: z.string(),
  })
  .refine(({ isPickup, phone }) => !isPickup || phone !== '', {
    path: ['phone'],
    message: 'Leave a number, we call when it is ready',
    when: () => true,
  });

export const emptyOrder: z.input<typeof order> = {
  part: null,
  pieces: null,
  isPickup: false,
  phone: '',
};
