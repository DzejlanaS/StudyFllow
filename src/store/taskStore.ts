
import { create } from "zustand";
import {
    deleteSavedTask,
    fetchTasks,
    saveTask,
    updateSavedTask,
} from "../data/api";
import type { Task } from "../types/Task";

type TaskStatus = "idle" | "loading" | "error" | "ready";

type NewTaskData = Omit<Task, "id" | "completed"> & {
  priority: Task["priority"];
};

type TaskStore = {
  tasks: Task[];
  status: TaskStatus;
  error: string | null;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addTask: (task: NewTaskData) => Promise<void>;
  updateTask: (id: number, task: NewTaskData) => void;
  deleteTask: (id: number) => void;
};

export const useTaskStore = create<TaskStore>()((set, get) => ({
  tasks: [],
  status: "idle",
  error: null,

  load: async () => {
    if (get().status === "loading" || get().status === "ready") {
      return;
    }

    set({ status: "loading", error: null });

    try {
      const tasks = await fetchTasks();
      set({ tasks, status: "ready", error: null });
    } catch {
      set({
        status: "error",
        error: "Could not load tasks. Please try again.",
      });
    }
  },

  refresh: async () => {
    const currentStatus = get().status;

    if (currentStatus !== "ready") {
      set({ status: "loading", error: null });
    } else {
      set({ error: null });
    }

    try {
      const tasks = await fetchTasks();
      set({ tasks, status: "ready", error: null });
    } catch {
      set({
        status: "error",
        error: "Could not refresh tasks. Please try again.",
      });
    }
  },

  addTask: async (task) => {
    const newTask = await saveTask({
      ...task,
      dueDate: task.dueDate || "Not set",
      priority: task.priority || "Medium",
      completed: false,
    });

    set((state) => ({
      tasks: [...state.tasks, newTask],
    }));
  },

  updateTask: (id, updatedData) => {
    const currentTask = get().tasks.find((task) => task.id === id);

    if (!currentTask) return;

    const updatedTask: Task = {
      ...currentTask,
      ...updatedData,
      dueDate: updatedData.dueDate || "Not set",
    };

    updateSavedTask(updatedTask);

    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? updatedTask : task
      ),
    }));
  },

  deleteTask: (id) => {
    deleteSavedTask(id);

    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    }));
  },
}));

export function useTask(id: number) {
  return useTaskStore((state) =>
    state.tasks.find((task) => task.id === id)
  );
}

