
import { SafeAreaView } from "react-native-safe-area-context";

import TaskList from "../../components/TaskList";
import { useTheme } from "../../hooks/useTheme";

export default function TasksScreen() {
  const { colors } = useTheme();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background,
      }}
    >
      <TaskList scrollEnabled={true} />
    </SafeAreaView>
  );
}
