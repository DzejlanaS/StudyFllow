
import { router, useLocalSearchParams } from "expo-router";
import {
  Pressable,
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
            backgroundColor: colors.background,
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
      contentContainerStyle={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <TaskDetails task={task} />

      <Pressable
        style={[
          styles.editButton,
          {
            backgroundColor: colors.primary,
          },
        ]}
        onPress={() =>
          router.push({
            pathname: "/edit-task/[id]" as any,
            params: {
              id: task.id.toString(),
            },
          })
        }
      >
        <Text style={styles.editButtonText}>
          Edit Task
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingBottom: 30,
  },

  editButton: {
    marginHorizontal: 24,
    marginTop: 20,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  editButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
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

