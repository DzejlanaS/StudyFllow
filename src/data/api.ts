
import { Task } from "../types/Task";
import { mockTasks } from "./tasks";

// Vraćanje na normalne mock podatke
let tasks: Task[] = [...mockTasks];

type NewTaskData = Omit<Task, "id">;

export async function saveTask(
  taskData: NewTaskData
): Promise<Task> {
  await new Promise((resolve) => setTimeout(resolve, 600));

  const newTask: Task = {
    ...taskData,
    id: Date.now(),
  };

  tasks = [...tasks, newTask];

  return newTask;
}

export async function fetchTasks(
  options?: { fail?: boolean }
): Promise<Task[]> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (options?.fail) {
    throw new Error("Failed to load tasks");
  }

  return [...tasks];
}

export function updateSavedTask(updatedTask: Task): void {
  tasks = tasks.map((task) =>
    task.id === updatedTask.id ? updatedTask : task
  );
}

export function deleteSavedTask(id: number): void {
  tasks = tasks.filter((task) => task.id !== id);
}


