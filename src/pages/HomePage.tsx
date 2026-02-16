import React from 'react';
import { useTaskStore, Task } from '@/store/useTaskStore';
import { TaskInput } from '@/components/TaskInput';
import { TaskItem } from '@/components/TaskItem';
import { ProgressHeader } from '@/components/ProgressHeader';
import { ThemeToggle } from '@/components/ThemeToggle';
import { AnimatePresence, motion } from 'framer-motion';
import { ScrollArea } from '@/components/ui/scroll-area';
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
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );
  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12 flex flex-col items-center">
          <header className="w-full max-w-2xl mb-12 space-y-4 text-center">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground"
            >
              Sanctuary
            </motion.h1>
            <ProgressHeader />
          </header>
          <main className="w-full max-w-2xl space-y-10 relative z-10">
            <TaskInput />
            <section className="space-y-6">
              <ScrollArea className="h-full max-h-[60vh] pr-4 -mr-4">
                <div className="space-y-8">
                  <DndContext 
                    sensors={sensors} 
                    collisionDetection={closestCenter} 
                    onDragEnd={handleDragEnd}
                  >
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
                  {tasks.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-20"
                    >
                      <p className="text-muted-foreground italic">Your mind is clear. Add a task to begin.</p>
                    </motion.div>
                  )}
                </div>
              </ScrollArea>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}