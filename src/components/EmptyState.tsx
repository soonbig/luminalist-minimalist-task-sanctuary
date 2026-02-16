import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function EmptyState() {
  const quotes = [
    "The way to get started is to quit talking and begin doing.",
    "Your mind is for having ideas, not holding them.",
    "Focus on being productive instead of busy.",
    "Simplicity is the ultimate sophistication.",
    "Order is the shape upon which beauty depends."
  ];
  const randomQuote = useMemo(() => quotes[Math.floor(Math.random() * quotes.length)], []);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-20 px-6 text-center"
    >
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
        <div className="relative h-20 w-20 flex items-center justify-center rounded-3xl bg-card border border-border/50 shadow-soft">
          <Sparkles className="h-10 w-10 text-primary animate-pulse" />
        </div>
      </div>
      <div className="space-y-4 max-w-sm">
        <h3 className="text-xl font-display font-bold text-foreground">Clear Mind, Clear Sanctuary</h3>
        <p className="text-sm italic text-muted-foreground leading-relaxed">
          "{randomQuote}"
        </p>
      </div>
      <div className="mt-10">
        <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/5 rounded-full px-6 gap-2">
          Start your focus session <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}