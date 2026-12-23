
import { useHeaderHeight } from "@react-navigation/elements";
import { router, useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import TaskForm from "../../components/TaskForm";
import { useTheme } from "../../hooks/useTheme";
import { useTask, useTaskStore } from "../../store/taskStore";
import type { TaskFormValues } from "../../utils/validateTask";

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { colors } = useTheme();

  const taskId = Number(id);
  const task = useTask(taskId);

  const hydrated = useTaskStore((state) => state.hydrated);
  const updateTask = useTaskStore((state) => state.updateTask);

  const headerHeight = useHeaderHeight();

  const close = () => {
    Keyboard.dismiss();

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  const handleUpdate = (values: TaskFormValues) => {
    Keyboard.dismiss();

    if (!task) return;

    updateTask(taskId, {
      title: values.title,
      description: values.description,
      subject: values.subject,
      dueDate: values.dueDate,
      priority: values.priority || "Medium",
      notes: values.notes || undefined,
      studyDuration: values.studyDuration.trim()
        ? Number(values.studyDuration.replace(",", "."))
        : undefined,
    });

    close();
  };

  // Wait until saved tasks are loaded from device storage
  if (!hydrated) {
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

  if (!task || !Number.isFinite(taskId)) {
    return (
      <SafeAreaView
        style={[
          styles.stateContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <Text style={[styles.notFoundText, { color: colors.text }]}>
          Task not found
        </Text>

        <Pressable
          onPress={close}
          style={[
            styles.button,
            { backgroundColor: colors.primary },
          ]}
        >
          <Text style={styles.buttonText}>Go back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={headerHeight}
      >
        <View
          style={[
            styles.header,
            { borderBottomColor: colors.muted },
          ]}
        >
          <Pressable
            onPress={close}
            hitSlop={12}
            style={styles.headerButton}
          >
            <Text style={{ color: colors.primary, fontWeight: "700" }}>
              Cancel
            </Text>
          </Pressable>

          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Edit Task
          </Text>

          <View style={styles.headerButton} />
        </View>

        <TaskForm
          initialValues={{
            title: task.title,
            description: task.description,
            subject: task.subject,
            dueDate: task.dueDate === "Not set" ? "" : task.dueDate,
            priority: task.priority,
            notes: task.notes ?? "",
            studyDuration:
              task.studyDuration !== undefined
                ? String(task.studyDuration)
                : "",
          }}
          submitLabel="Save Changes"
          onSubmit={handleUpdate}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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

  notFoundText: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 20,
  },

  button: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },

  headerButton: {
    minWidth: 70,
    minHeight: 44,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 8,
  },

  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
});
