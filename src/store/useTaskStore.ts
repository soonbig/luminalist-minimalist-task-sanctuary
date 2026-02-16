import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
export type Priority = 'low' | 'medium' | 'high';
export type Category = 'Personal' | 'Work' | 'Focus' | 'Habit';
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  createdAt: number;
  completedAt?: number;
}
interface TaskState {
  tasks: Task[];
  hasHydrated: boolean;
  zenModeActive: boolean;
  setHasHydrated: (state: boolean) => void;
  setZenMode: (active: boolean) => void;
  addTask: (title: string, priority?: Priority, category?: Category) => void;
  updateTask: (id: string, updates: Partial<Pick<Task, 'title' | 'category' | 'priority'>>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  clearCompleted: () => void;
  reorderTasks: (tasks: Task[]) => void;
}
export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      hasHydrated: false,
      zenModeActive: false,
      setHasHydrated: (state) => set({ hasHydrated: state }),
      setZenMode: (active) => set({ zenModeActive: active }),
      addTask: (title, priority = 'medium', category = 'Personal') =>
        set((state) => ({
          tasks: [
            {
              id: crypto.randomUUID(),
              title,
              completed: false,
              priority,
              category,
              createdAt: Date.now(),
            },
            ...state.tasks,
          ],
        })),
      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        })),
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  completed: !task.completed,
                  completedAt: !task.completed ? Date.now() : undefined,
                }
              : task
          ),
        })),
      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),
      clearCompleted: () =>
        set((state) => ({
          tasks: state.tasks.filter((task) => !task.completed),
        })),
      reorderTasks: (newTasks) => set({ tasks: newTasks }),
    }),
    {
      name: 'luminalist-tasks',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);