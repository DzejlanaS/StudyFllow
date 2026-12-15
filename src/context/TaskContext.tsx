
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  fetchTasks,
  saveTask,
  updateSavedTask,
} from "../data/api";

import { Task } from "../types/Task";

type NewTaskData = {
  title: string;
  description: string;
  subject: string;
  dueDate: string;
  priority?: Task["priority"];
  notes?: string;
  studyDuration?: number;
};

type TaskContextType = {
  tasks: Task[];
  addTask: (task: NewTaskData) => Promise<void>;
  updateTask: (id: number, task: NewTaskData) => void;
  refreshTasks: () => Promise<void>;
};

const TaskContext = createContext<TaskContextType | undefined>(
  undefined
);

type TaskProviderProps = {
  children: ReactNode;
};

export function TaskProvider({ children }: TaskProviderProps) {
  const [tasks, setTasks] = useState<Task[]>([]);

  const refreshTasks = useCallback(async () => {
    const savedTasks = await fetchTasks();
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    refreshTasks();
  }, [refreshTasks]);

  const addTask = useCallback(async (task: NewTaskData) => {
    const newTask = await saveTask({
      title: task.title,
      description: task.description,
      subject: task.subject,
      dueDate: task.dueDate || "Not set",
      priority: task.priority ?? "Medium",
      completed: false,
      notes: task.notes,
      studyDuration: task.studyDuration,
    });

    setTasks((currentTasks) => [...currentTasks, newTask]);
  }, []);

  const updateTask = useCallback(
    (id: number, updatedData: NewTaskData) => {
      setTasks((currentTasks) => {
        const updatedTasks = currentTasks.map((task) => {
          if (task.id !== id) {
            return task;
          }

          const updatedTask: Task = {
            ...task,
            title: updatedData.title,
            description: updatedData.description,
            subject: updatedData.subject,
            dueDate: updatedData.dueDate || "Not set",
            priority: updatedData.priority ?? task.priority,
            notes: updatedData.notes ?? "",
            studyDuration: updatedData.studyDuration,
          };

          updateSavedTask(updatedTask);

          return updatedTask;
        });

        return updatedTasks;
      });
    },
    []
  );

  const value = useMemo(
    () => ({
      tasks,
      addTask,
      updateTask,
      refreshTasks,
    }),
    [tasks, addTask, updateTask, refreshTasks]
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
    throw new Error("useTasks must be used inside TaskProvider");
  }

  return context;
}
