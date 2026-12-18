
import { useHeaderHeight } from "@react-navigation/elements";
import { router } from "expo-router";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import TaskForm from "../components/TaskForm";
import { useTheme } from "../hooks/useTheme";
import { useTaskStore } from "../store/taskStore";
import type { TaskFormValues } from "../utils/validateTask";

export default function NewTaskScreen() {
  const { colors } = useTheme();
  const addTask = useTaskStore((state) => state.addTask);
  const headerHeight = useHeaderHeight();

  const close = () => {
    Keyboard.dismiss();

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  const handleCreate = async (values: TaskFormValues) => {
    Keyboard.dismiss();

    await addTask({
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
            New Task
          </Text>

          <View style={styles.headerButton} />
        </View>

        <TaskForm
          initialValues={{
            title: "",
            description: "",
            subject: "",
            dueDate: "",
            priority: "",
            notes: "",
            studyDuration: "",
          }}
          submitLabel="Done"
          onSubmit={handleCreate}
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
