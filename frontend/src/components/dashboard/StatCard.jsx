import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ label, value, icon: Icon, accent = 'pine' }) => {
  const accentMap = {
    pine: 'from-pine-500 to-pine-700',
    amber: 'from-amber-400 to-amber-600',
    clay: 'from-clay-400 to-clay-600',
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-pine-100 dark:border-pine-800 bg-white/80 dark:bg-pine-800/30 p-5 flex items-center gap-4"
    >
      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${accentMap[accent]} flex items-center justify-center text-white shrink-0`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-display font-bold leading-tight">{value}</p>
        <p className="text-xs text-ink/50 dark:text-paper/50">{label}</p>
      </div>
    </motion.div>
  );
};

export default StatCard;
