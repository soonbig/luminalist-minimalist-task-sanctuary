import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, GripVertical } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Task, useTaskStore } from '@/store/useTaskStore';
import { cn } from '@/lib/utils';
interface TaskItemProps {
  task: Task;
}
export function TaskItem({ task }: TaskItemProps) {
  const toggleTask = useTaskStore((s) => s.toggleTask);
  const deleteTask = useTaskStore((s) => s.deleteTask);
  const priorityColors = {
    low: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    medium: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    high: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  };
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      className={cn(
        "group flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300",
        "bg-card/40 backdrop-blur-sm border-border/50 hover:border-primary/20 hover:shadow-soft",
        task.completed && "bg-muted/30"
      )}
    >
      <div className="flex items-center gap-3 flex-1">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => toggleTask(task.id)}
          className="w-5 h-5 rounded-full border-2 border-primary/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-colors"
        />
        <div className="flex flex-col min-w-0">
          <span className={cn(
            "text-[15px] font-medium transition-all duration-300 relative inline-block truncate",
            task.completed && "text-muted-foreground line-through decoration-primary/40"
          )}>
            {task.title}
          </span>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={cn(
              "text-[10px] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider",
              priorityColors[task.priority]
            )}>
              {task.priority}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => deleteTask(task.id)}
          className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}