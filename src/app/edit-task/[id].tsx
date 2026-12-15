
import { useHeaderHeight } from "@react-navigation/elements";
import { router, useLocalSearchParams } from "expo-router";
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import TaskForm from "../../components/TaskForm";
import { useTasks } from "../../context/TaskContext";
import { useTheme } from "../../hooks/useTheme";
import type { TaskFormValues } from "../../utils/validateTask";

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { colors } = useTheme();
  const { tasks, updateTask } = useTasks();
  const headerHeight = useHeaderHeight();

  const task = tasks.find((item) => item.id.toString() === id);

  const close = () => {
    Keyboard.dismiss();

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  const handleSave = async (values: TaskFormValues) => {
    if (!task) return;

    Keyboard.dismiss();

    updateTask(task.id, {
      title: values.title.trim(),
      description:
        values.description.trim() || "No description added.",
      subject: values.subject.trim(),
      dueDate: values.dueDate.trim() || "Not set",
      priority: values.priority || task.priority,
      notes: values.notes.trim() || "",
      studyDuration: values.studyDuration.trim()
        ? Number(values.studyDuration.replace(",", "."))
        : undefined,
    });

    close();
  };

  if (!task) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor: colors.background },
        ]}
      >
        <View style={styles.notFound}>
          <Text style={[styles.notFoundText, { color: colors.text }]}>
            Task not found
          </Text>

          <Pressable onPress={close}>
            <Text style={[styles.backText, { color: colors.primary }]}>
              Go back
            </Text>
          </Pressable>
        </View>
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
          <Pressable onPress={close} hitSlop={12}>
            <Text style={[styles.headerButton, { color: colors.primary }]}>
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
            studyDuration: task.studyDuration?.toString() ?? "",
          }}
          submitLabel="Save Changes"
          onSubmit={handleSave}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerButton: {
    width: 65,
    fontSize: 15,
    fontWeight: "600",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  notFoundText: {
    fontSize: 18,
    fontWeight: "600",
  },
  backText: {
    fontSize: 16,
    fontWeight: "600",
  },
});


