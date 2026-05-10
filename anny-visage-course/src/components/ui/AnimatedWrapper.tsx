'use client';
import { motion } from 'framer-motion';

export const AnimatedWrapper = ({ children }: React.PropsWithChildren) => (
  <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
    {children}
  </motion.div>
);
