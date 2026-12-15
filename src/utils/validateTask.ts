
export type TaskFormValues = {
  title: string;
  description: string;
  subject: string;
  dueDate: string;
  priority: "Low" | "Medium" | "High" | "";
  notes: string;
  studyDuration: string;
};

export type TaskFormErrors = {
  title?: string;
  subject?: string;
  dueDate?: string;
  studyDuration?: string;
};

export function validateTask(
  values: TaskFormValues,
  todayDate: string = new Date().toISOString().split("T")[0]
): TaskFormErrors {
  const errors: TaskFormErrors = {};

  if (!values.title.trim()) {
    errors.title = "Task title is required.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Subject is required.";
  }

  const dueDate = values.dueDate.trim();

  if (dueDate) {
    const pattern = /^\d{4}-\d{2}-\d{2}$/;

    if (!pattern.test(dueDate)) {
      errors.dueDate = "Use YYYY-MM-DD format.";
    } else {
      const [year, month, day] = dueDate.split("-").map(Number);

      const date = new Date(Date.UTC(year, month - 1, day));

      const isValidDate =
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day;

      if (!isValidDate) {
        errors.dueDate = "Enter a valid date.";
      } else if (dueDate > todayDate) {
        errors.dueDate = "Due date cannot be in the future.";
      }
    }
  }

  const duration = values.studyDuration.trim();

  if (duration) {
    const normalizedDuration = duration.replace(",", ".");

    if (!/^\d+(\.\d+)?$/.test(normalizedDuration)) {
      errors.studyDuration = "Enter a valid number.";
    } else if (Number(normalizedDuration) < 0) {
      errors.studyDuration = "Duration cannot be negative.";
    } else if (Number(normalizedDuration) === 0) {
      errors.studyDuration = "Duration must be greater than zero.";
    }
  }

  return errors;
}
