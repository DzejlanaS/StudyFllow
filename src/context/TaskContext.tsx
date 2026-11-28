import {
    createContext,
    ReactNode,
    useContext,
    useMemo,
    useState,
} from "react";

import { mockTasks } from "../data/tasks";
import { Task } from "../types/Task";

type NewTaskData = {
  title: string;
  description: string;
  subject: string;
  dueDate: string;
};

type TaskContextType = {
  tasks: Task[];
  addTask: (task: NewTaskData) => void;
};

const TaskContext = createContext<
  TaskContextType | undefined
>(undefined);

type TaskProviderProps = {
  children: ReactNode;
};

export function TaskProvider({
  children,
}: TaskProviderProps) {
  const [tasks, setTasks] =
    useState<Task[]>(mockTasks);

  const addTask = (task: NewTaskData) => {
    const newTask: Task = {
      id: Date.now(),
      title: task.title,
      description: task.description,
      subject: task.subject,
      dueDate: task.dueDate || "Not set",
      priority: "Medium",
      completed: false,
    };

    setTasks((currentTasks) => [
      ...currentTasks,
      newTask,
    ]);
  };

  const value = useMemo(
    () => ({
      tasks,
      addTask,
    }),
    [tasks]
  );

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error(
      "useTasks must be used inside TaskProvider"
    );
  }

  return context;
}