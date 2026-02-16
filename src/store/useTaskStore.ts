import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
export type Priority = 'low' | 'medium' | 'high';
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  createdAt: number;
}
interface TaskState {
  tasks: Task[];
  addTask: (title: string, priority?: Priority) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  clearCompleted: () => void;
}
export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      addTask: (title, priority = 'medium') =>
        set((state) => ({
          tasks: [
            {
              id: crypto.randomUUID(),
              title,
              completed: false,
              priority,
              createdAt: Date.now(),
            },
            ...state.tasks,
          ],
        })),
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task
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
    }),
    {
      name: 'luminalist-tasks',
      storage: createJSONStorage(() => localStorage),
    }
  )
);