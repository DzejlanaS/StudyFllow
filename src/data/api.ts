
import { Task } from "../types/Task";
import { mockTasks } from "./tasks";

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

export async function fetchTasks(): Promise<Task[]> {
  return [...tasks];
}

export function updateSavedTask(updatedTask: Task): void {
  tasks = tasks.map((task) =>
    task.id === updatedTask.id ? updatedTask : task
  );
}
