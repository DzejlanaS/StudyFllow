import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet } from "react-native";

import TaskDetails from "../../components/TaskDetails";
import { mockTasks } from "../../data/tasks";

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const task = mockTasks.find(
    (item) => item.id.toString() === id
  );

  if (!task) {
    return null;
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <TaskDetails task={task} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
});