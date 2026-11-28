import { useLocalSearchParams } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";

import TaskDetails from "../../components/TaskDetails";
import { useTasks } from "../../context/TaskContext";
import { useTheme } from "../../hooks/useTheme";

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const { colors } = useTheme();
  const { tasks } = useTasks();

  const task = tasks.find(
    (item) => item.id.toString() === id
  );

  if (!task) {
    return (
      <ScrollView
        contentContainerStyle={[
          styles.notFound,
          {
            backgroundColor:
              colors.background,
          },
        ]}
      >
        <Text
          style={[
            styles.notFoundText,
            {
              color: colors.text,
            },
          ]}
        >
          Task not found
        </Text>
      </ScrollView>
    );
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

  notFound: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  notFoundText: {
    fontSize: 18,
    fontWeight: "600",
  },
});