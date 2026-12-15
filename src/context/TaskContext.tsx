
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  deleteSavedTask,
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
  loading: boolean;
  error: string | null;
  refreshing: boolean;
  addTask: (task: NewTaskData) => Promise<void>;
  updateTask: (id: number, task: NewTaskData) => void;
  deleteTask: (id: number) => void;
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const hasLoaded = useRef(false);

  const refreshTasks = useCallback(async () => {
    const firstLoad = !hasLoaded.current;

    if (firstLoad) {
      setLoading(true);
    } else {
      setRefreshing(true);
    }

    setError(null);

    try {
      const savedTasks = await fetchTasks();

      setTasks(savedTasks);
      hasLoaded.current = true;
    } catch {
      setError("Could not load tasks. Please try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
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
      setTasks((currentTasks) =>
        currentTasks.map((task) => {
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
        })
      );
    },
    []
  );

  const deleteTask = useCallback((id: number) => {
    deleteSavedTask(id);

    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id)
    );
  }, []);

  const value = useMemo(
    () => ({
      tasks,
      loading,
      error,
      refreshing,
      addTask,
      updateTask,
      deleteTask,
      refreshTasks,
    }),
    [
      tasks,
      loading,
      error,
      refreshing,
      addTask,
      updateTask,
      deleteTask,
      refreshTasks,
    ]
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

