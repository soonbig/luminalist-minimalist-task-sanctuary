import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, GripVertical, Check } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Task, useTaskStore } from '@/store/useTaskStore';
import { cn } from '@/lib/utils';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import confetti from 'canvas-confetti';
interface TaskItemProps {
  task: Task;
}
export function TaskItem({ task }: TaskItemProps) {
  const toggleTask = useTaskStore((s) => s.toggleTask);
  const deleteTask = useTaskStore((s) => s.deleteTask);
  const updateTask = useTaskStore((s) => s.updateTask);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ 
    id: task.id, 
    disabled: task.completed || isEditing 
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 'auto',
  };
  const handleToggle = () => {
    if (!task.completed) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#6366F1', '#A855F7', '#EC4899']
      });
    }
    toggleTask(task.id);
  };
  const handleSave = () => {
    if (editValue.trim() && editValue !== task.title) {
      updateTask(task.id, { title: editValue.trim() });
    }
    setIsEditing(false);
  };
  const priorityColors = {
    low: 'text-emerald-500',
    medium: 'text-amber-500',
    high: 'text-rose-500',
  };
  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={cn(
        "group flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300",
        "bg-card/40 backdrop-blur-sm border-border/50 hover:border-primary/20",
        isDragging && "shadow-glow opacity-90 scale-[1.02] border-primary/40",
        task.completed && "bg-muted/30"
      )}
    >
      {!task.completed && !isEditing && (
        <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-1 -ml-2 text-muted-foreground/30 hover:text-muted-foreground/60 transition-colors">
          <GripVertical className="h-4 w-4" />
        </div>
      )}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <Checkbox
          checked={task.completed}
          onCheckedChange={handleToggle}
          className="w-5 h-5 rounded-full border-2 border-primary/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-colors"
        />
        <div className="flex flex-col min-w-0 flex-1">
          {isEditing ? (
            <div className="flex items-center gap-2">
              <Input
                autoFocus
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={handleSave}
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                className="h-7 text-sm py-0 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
              />
              <Check className="h-3 w-3 text-primary cursor-pointer" onClick={handleSave} />
            </div>
          ) : (
            <span 
              onDoubleClick={() => !task.completed && setIsEditing(true)}
              className={cn(
                "text-[15px] font-medium transition-all duration-300 relative inline-block truncate cursor-text",
                task.completed && "text-muted-foreground"
              )}
            >
              {task.title}
              {task.completed && (
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  className="absolute left-0 top-1/2 h-[1px] bg-primary/40"
                />
              )}
            </span>
          )}
          <div className="flex items-center gap-2 mt-1">
            <span className={cn("text-[9px] font-bold uppercase tracking-widest", priorityColors[task.priority])}>
              {task.priority}
            </span>
            <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/40">•</span>
            <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/60">
              {task.category}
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