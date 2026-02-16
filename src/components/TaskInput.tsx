import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Command, Hash } from 'lucide-react';
import { useTaskStore, Priority, Category } from '@/store/useTaskStore';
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
  const [category, setCategory] = useState<Category>('Personal');
  const [isFocused, setIsFocused] = useState(false);
  const addTask = useTaskStore((s) => s.addTask);
  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (title.trim()) {
      addTask(title.trim(), priority, category);
      setTitle('');
    }
  };
  const priorities: Priority[] = ['low', 'medium', 'high'];
  const categories: Category[] = ['Work', 'Personal', 'Focus', 'Habit'];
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
          placeholder="What's next in your flow?"
          className="border-0 bg-transparent focus-visible:ring-0 text-[16px] placeholder:text-muted-foreground/30 h-12 shadow-none"
        />
        <div className="flex items-center gap-1.5">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-tight px-2.5 py-1.5 rounded-lg bg-secondary text-secondary-foreground/70 hover:bg-secondary/80 transition-colors">
                <Hash className="h-3 w-3 opacity-50" />
                {category}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass min-w-[120px]">
              {categories.map((c) => (
                <DropdownMenuItem key={c} onClick={() => setCategory(c)} className="text-xs font-bold uppercase tracking-widest">
                  {c}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button type="button" className="text-[10px] font-bold uppercase tracking-tight px-2.5 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                {priority}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="glass min-w-[120px]">
              {priorities.map((p) => (
                <DropdownMenuItem key={p} onClick={() => setPriority(p)} className="text-xs font-bold uppercase tracking-widest">
                  {p} Priority
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="hidden sm:flex items-center gap-0.5 text-[9px] font-mono text-muted-foreground/40 bg-muted/30 px-2 py-1.5 rounded-lg border border-border/50">
            <Command className="h-2.5 w-2.5" />
            <span>↵</span>
          </div>
        </div>
      </div>
    </form>
  );
}