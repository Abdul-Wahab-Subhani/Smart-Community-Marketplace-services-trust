import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true, ...props }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      className={`rounded-2xl border border-pine-100 dark:border-pine-800 bg-white/80 dark:bg-pine-800/30
        backdrop-blur-sm shadow-soft transition-shadow duration-300 ${hover ? 'hover:shadow-glow' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
