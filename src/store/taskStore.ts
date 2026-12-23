
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import {
  createJSONStorage,
  persist,
} from "zustand/middleware";

import { sampleTasks } from "../data/sample-tasks";
import type { Task } from "../types/Task";

type NewTaskData = Omit<Task, "id" | "completed"> & {
  priority: Task["priority"];
};

type TaskStore = {
  tasks: Task[];
  hydrated: boolean;
  addTask: (task: NewTaskData) => void;
  updateTask: (id: number, task: NewTaskData) => void;
  deleteTask: (id: number) => void;
  resetTasks: () => Promise<void>;
};

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: sampleTasks,
      hydrated: false,

      addTask: (task) => {
        const newTask: Task = {
          ...task,
          id: Date.now(),
          dueDate: task.dueDate || "Not set",
          priority: task.priority || "Medium",
          completed: false,
        };

        set((state) => ({
          tasks: [...state.tasks, newTask],
        }));
      },

      updateTask: (id, updatedData) => {
        const currentTask = get().tasks.find(
          (task) => task.id === id
        );

        if (!currentTask) return;

        const updatedTask: Task = {
          ...currentTask,
          ...updatedData,
          dueDate: updatedData.dueDate || "Not set",
        };

        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? updatedTask : task
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter(
            (task) => task.id !== id
          ),
        }));
      },

      resetTasks: async () => {
        await useTaskStore.persist.clearStorage();

        set({
          tasks: sampleTasks,
        });
      },
    }),
    {
      name: "studyflow-tasks",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        tasks: state.tasks,
      }),
      version: 1,
      onRehydrateStorage: () => () => {
        useTaskStore.setState({
          hydrated: true,
        });
      },
    }
  )
);

export function useTask(id: number) {
  return useTaskStore((state) =>
    state.tasks.find((task) => task.id === id)
  );
}


