import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Command } from 'lucide-react';
import { useTaskStore, Priority } from '@/store/useTaskStore';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
export function TaskInput() {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [isFocused, setIsFocused] = useState(false);
  const addTask = useTaskStore((s) => s.addTask);
  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (title.trim()) {
      addTask(title.trim(), priority);
      setTitle('');
    }
  };
  const priorityLabels: Record<Priority, string> = {
    low: 'Low Priority',
    medium: 'Medium Priority',
    high: 'High Priority',
  };
  return (
    <form 
      onSubmit={handleSubmit}
      className={cn(
        "relative group transition-all duration-500 rounded-3xl p-1.5 bg-card/30 backdrop-blur-xl border border-border/50",
        isFocused && "ring-2 ring-primary/20 border-primary/30 bg-card/60 shadow-glow"
      )}
    >
      <div className="flex items-center gap-2 px-3">
        <motion.div
          animate={{ rotate: isFocused ? 90 : 0 }}
          className="flex-shrink-0 text-primary/60"
        >
          <Plus className="h-5 w-5" />
        </motion.div>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="I need to..."
          className="border-0 bg-transparent focus-visible:ring-0 text-[16px] placeholder:text-muted-foreground/50 h-12 shadow-none"
        />
        <div className="flex items-center gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="text-[11px] font-bold uppercase tracking-tight px-2 py-1 rounded-lg bg-secondary text-secondary-foreground/70 hover:bg-secondary/80 transition-colors"
              >
                {priority}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass">
              {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                <DropdownMenuItem 
                  key={p} 
                  onClick={() => setPriority(p)}
                  className="capitalize text-xs font-medium"
                >
                  {priorityLabels[p]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="hidden sm:flex items-center gap-1 text-[10px] font-mono text-muted-foreground/40 bg-muted/30 px-2 py-1.5 rounded-lg border border-border/50 ml-2">
            <Command className="h-2.5 w-2.5" />
            <span>ENTER</span>
          </div>
        </div>
      </div>
    </form>
  );
}