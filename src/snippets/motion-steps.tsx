import { AnimatePresence, motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useStepMotion } from '@/registry/default/lib/motion';

export const OrderStep = ({ step, form }: { step: number; form: ReactNode }) => {
  const { content, frame, presence, slide } = useStepMotion(step);

  return (
    <motion.div {...frame}>
      <div {...content}>
        <AnimatePresence {...presence}>
          <motion.div key={step} {...slide}>
            {form}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
