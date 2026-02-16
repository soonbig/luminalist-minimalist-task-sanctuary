import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTaskStore } from '@/store/useTaskStore';
import { Button } from '@/components/ui/button';
import { CheckCircle2, X } from 'lucide-react';
import confetti from 'canvas-confetti';
export function ZenMode() {
  const tasks = useTaskStore((s) => s.tasks);
  const setZenMode = useTaskStore((s) => s.setZenMode);
  const toggleTask = useTaskStore((s) => s.toggleTask);
  const zenModeActive = useTaskStore((s) => s.zenModeActive);
  const topTask = tasks.find((t) => !t.completed);
  const handleComplete = () => {
    if (topTask) {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 },
      });
      toggleTask(topTask.id);
    }
  };
  if (!zenModeActive) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 bg-background/80 backdrop-blur-3xl"
      >
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-gradient-mesh pointer-events-none"
        />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setZenMode(false)}
          className="absolute top-8 right-8 text-muted-foreground hover:text-foreground"
        >
          <X className="h-6 w-6" />
        </Button>
        <div className="relative z-10 w-full max-w-3xl text-center space-y-12">
          {topTask ? (
            <>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="space-y-4"
              >
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary/60">
                  Current Focus
                </span>
                <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground leading-tight">
                  {topTask.title}
                </h2>
                <div className="flex justify-center gap-3 pt-4">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest border border-primary/20">
                    {topTask.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-secondary text-muted-foreground text-xs font-bold uppercase tracking-widest border border-border/50">
                    {topTask.priority} Priority
                  </span>
                </div>
              </motion.div>
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="pt-8"
              >
                <Button
                  size="lg"
                  onClick={handleComplete}
                  className="h-20 px-12 rounded-full text-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow-lg transition-all hover:scale-105 active:scale-95"
                >
                  <CheckCircle2 className="mr-3 h-6 w-6" />
                  Mark Complete
                </Button>
              </motion.div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-display font-bold text-muted-foreground">
                All clear. Tranquility achieved.
              </h2>
              <Button variant="outline" onClick={() => setZenMode(false)}>
                Return to Dashboard
              </Button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}