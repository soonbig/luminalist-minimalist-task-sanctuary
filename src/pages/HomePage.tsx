import React, { useState } from 'react';
import { useTaskStore, Category } from '@/store/useTaskStore';
import { TaskInput } from '@/components/TaskInput';
import { TaskItem } from '@/components/TaskItem';
import { ProgressHeader } from '@/components/ProgressHeader';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ZenMode } from '@/components/ZenMode';
import { EmptyState } from '@/components/EmptyState';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
export function HomePage() {
  const tasks = useTaskStore((s) => s.tasks);
  const hasHydrated = useTaskStore((s) => s.hasHydrated);
  const reorderTasks = useTaskStore((s) => s.reorderTasks);
  const setZenMode = useTaskStore((s) => s.setZenMode);
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );
  const categories: (Category | 'All')[] = ['All', 'Work', 'Personal', 'Focus', 'Habit'];
  const filteredTasks = tasks.filter(t => activeCategory === 'All' || t.category === activeCategory);
  const activeTasks = filteredTasks.filter((t) => !t.completed);
  const completedTasks = filteredTasks.filter((t) => t.completed);
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = tasks.findIndex((t) => t.id === active.id);
      const newIndex = tasks.findIndex((t) => t.id === over.id);
      reorderTasks(arrayMove(tasks, oldIndex, newIndex));
    }
  };
  if (!hasHydrated) return null;
  return (
    <div className="min-h-screen bg-background relative overflow-hidden font-sans selection:bg-primary/10">
      <div className="absolute inset-0 bg-gradient-mesh opacity-[0.03] dark:opacity-[0.07] pointer-events-none" />
      <ThemeToggle />
      <ZenMode />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12 flex flex-col items-center">
          <header className="w-full max-w-2xl mb-12 space-y-6 text-center">
            <div className="flex items-center justify-between">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-4xl font-display font-bold tracking-tight text-foreground"
              >
                Sanctuary
              </motion.h1>
              <Button 
                onClick={() => setZenMode(true)}
                variant="outline" 
                size="sm" 
                className="rounded-full bg-primary/5 border-primary/20 text-primary hover:bg-primary/10 gap-2"
              >
                <Zap className="h-3.5 w-3.5 fill-primary" />
                Zen Mode
              </Button>
            </div>
            <ProgressHeader />
          </header>
          <main className="w-full max-w-2xl space-y-8 relative z-10">
            <TaskInput />
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap border",
                    activeCategory === cat 
                      ? "bg-primary text-primary-foreground border-primary shadow-glow" 
                      : "bg-secondary/50 text-muted-foreground border-border/50 hover:bg-secondary"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
            <section className="space-y-6">
              {tasks.length === 0 ? (
                <EmptyState />
              ) : (
                <ScrollArea className="h-full max-h-[60vh] pr-4 -mr-4">
                  <div className="space-y-8">
                    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                      <SortableContext items={activeTasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                        <div className="space-y-3">
                          <AnimatePresence mode="popLayout">
                            {activeTasks.map((task) => (
                              <TaskItem key={task.id} task={task} />
                            ))}
                          </AnimatePresence>
                        </div>
                      </SortableContext>
                    </DndContext>
                    {completedTasks.length > 0 && (
                      <div className="space-y-4 pt-4 border-t border-border/50">
                        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground/60 px-2">
                          Completed
                        </h2>
                        <div className="space-y-3 opacity-60 grayscale-[0.5]">
                          <AnimatePresence mode="popLayout">
                            {completedTasks.map((task) => (
                              <TaskItem key={task.id} task={task} />
                            ))}
                          </AnimatePresence>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              )}
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}