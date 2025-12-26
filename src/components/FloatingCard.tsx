import React from 'react';
import { motion } from 'framer-motion';

interface FloatingCardProps {
  children: React.ReactNode;
  delay?: number;
  distance?: number;
}

export function FloatingCard({ children, delay = 0, distance = 20 }: FloatingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.1, 0.25, 1], // Custom ease curve
      }}
      whileHover={{ 
        y: -10,
        transition: { duration: 0.3 }
      }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}