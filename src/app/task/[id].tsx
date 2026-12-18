
import { router, useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import TaskDetails from "../../components/TaskDetails";
import { useTheme } from "../../hooks/useTheme";
import { useTask, useTaskStore } from "../../store/taskStore";

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();

  const { colors } = useTheme();

  const taskId = Number(id);
  const task = useTask(taskId);
  const status = useTaskStore((state) => state.status);
  const error = useTaskStore((state) => state.error);

  if (status === "idle" || status === "loading") {
    return (
      <View
        style={[
          styles.stateContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.stateText, { color: colors.muted }]}>
          Loading task...
        </Text>
      </View>
    );
  }

  if (status === "error") {
    return (
      <View
        style={[
          styles.stateContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <Text style={[styles.notFoundText, { color: colors.text }]}>
          Could not load task
        </Text>

        <Text style={[styles.stateText, { color: colors.muted }]}>
          {error}
        </Text>
      </View>
    );
  }

  if (!task || !Number.isFinite(taskId)) {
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

  stateContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },

  stateText: {
    fontSize: 14,
    marginTop: 12,
    textAlign: "center",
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
    textAlign: "center",
  },
});

