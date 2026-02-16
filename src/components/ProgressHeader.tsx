import React from 'react';
import { motion } from 'framer-motion';
import { useTaskStore } from '@/store/useTaskStore';
export function ProgressHeader() {
  const tasks = useTaskStore((s) => s.tasks);
  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end px-1">
        <div className="text-left">
          <p className="text-sm font-medium text-muted-foreground tracking-tight">Today's Flow</p>
          <h2 className="text-2xl font-display font-bold tabular-nums">
            {completedCount}<span className="text-muted-foreground/30 mx-1">/</span>{totalCount}
          </h2>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-primary/80 uppercase tracking-widest">{percentage}% DONE</p>
        </div>
      </div>
      <div className="h-1.5 w-full bg-secondary/50 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "circOut" }}
          className="h-full bg-gradient-to-r from-primary to-indigo-500 rounded-full shadow-glow"
        />
      </div>
    </div>
  );
}