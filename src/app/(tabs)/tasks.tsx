import { SafeAreaView } from "react-native-safe-area-context";

import TaskList from "../../components/TaskList";
import { useTasks } from "../../context/TaskContext";
import { useTheme } from "../../hooks/useTheme";

export default function TasksScreen() {
  const { colors } = useTheme();
  const { tasks } = useTasks();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background,
      }}
    >
      <TaskList
        tasks={tasks}
        scrollEnabled={true}
      />
    </SafeAreaView>
  );
}