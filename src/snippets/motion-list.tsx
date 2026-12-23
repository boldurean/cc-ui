import { AnimatePresence, motion } from 'motion/react';
import { useRowMotion } from '@/registry/default/lib/motion';

export const OrderLines = ({ names }: { names: readonly string[] }) => {
  const row = useRowMotion();

  return (
    <ul aria-label="Things in the order" className="relative">
      <AnimatePresence initial={false} mode="popLayout">
        {names.map((name) => (
          <motion.li key={name} {...row}>
            {name}
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
};
