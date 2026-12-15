
import { useHeaderHeight } from "@react-navigation/elements";
import { router, useLocalSearchParams } from "expo-router";
import { useRef, useState, type ComponentRef } from "react";
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import FormField from "../../components/FormField";
import { useTasks } from "../../context/TaskContext";
import { useTheme } from "../../hooks/useTheme";
import {
  validateTask,
  type TaskFormErrors,
} from "../../utils/validateTask";

type TextInputRef = ComponentRef<typeof TextInput>;
type Priority = "Low" | "Medium" | "High";

type FormValues = {
  title: string;
  description: string;
  subject: string;
  dueDate: string;
  priority: Priority | "";
  notes: string;
  studyDuration: string;
};

const priorities: Priority[] = ["Low", "Medium", "High"];

export default function EditTaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { colors } = useTheme();
  const { tasks, updateTask } = useTasks();
  const headerHeight = useHeaderHeight();

  const task = tasks.find((item) => item.id.toString() === id);

  const titleRef = useRef<TextInputRef>(null);
  const descriptionRef = useRef<TextInputRef>(null);
  const subjectRef = useRef<TextInputRef>(null);
  const dueDateRef = useRef<TextInputRef>(null);
  const savingLock = useRef(false);

  const [values, setValues] = useState<FormValues>(() => ({
    title: task?.title ?? "",
    description: task?.description ?? "",
    subject: task?.subject ?? "",
    dueDate:
      task?.dueDate === "Not set" ? "" : task?.dueDate ?? "",
    priority: task?.priority ?? "",
    notes: task?.notes ?? "",
    studyDuration: task?.studyDuration?.toString() ?? "",
  }));

  const [notesEnabled, setNotesEnabled] = useState(
    Boolean(task?.notes)
  );
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const originalDueDate =
    task?.dueDate === "Not set" ? "" : task?.dueDate ?? "";

  const validationValues = {
    ...values,
    dueDate:
      values.dueDate.trim() === originalDueDate
        ? ""
        : values.dueDate,
  };

  const errors: TaskFormErrors = hasSubmitted
    ? validateTask(validationValues)
    : {};

  const setField = (key: keyof FormValues, value: string) => {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const close = () => {
    Keyboard.dismiss();

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  const handleSave = () => {
    if (savingLock.current || !task) {
      return;
    }

    setHasSubmitted(true);

    const validationErrors = validateTask(validationValues);

    if (Object.keys(validationErrors).length > 0) {
      Alert.alert(
        "Please check the form",
        Object.values(validationErrors)
          .filter(Boolean)
          .join("\n")
      );
      return;
    }

    savingLock.current = true;
    setIsSaving(true);
    Keyboard.dismiss();

    try {
      updateTask(task.id, {
        title: values.title.trim(),
        description:
          values.description.trim() || "No description added.",
        subject: values.subject.trim(),
        dueDate: values.dueDate.trim() || "Not set",
        priority: values.priority || task.priority,
        notes: notesEnabled ? values.notes.trim() : "",
        studyDuration: values.studyDuration.trim()
          ? Number(values.studyDuration.replace(",", "."))
          : undefined,
      });

      router.back();
    } catch (error) {
      console.error("Could not update task:", error);
      savingLock.current = false;
      setIsSaving(false);

      Alert.alert(
        "Error",
        "Could not update the task. Please try again."
      );
    }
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
          <Text
            style={[
              styles.notFoundText,
              { color: colors.text },
            ]}
          >
            Task not found
          </Text>

          <Pressable onPress={close}>
            <Text
              style={[
                styles.backText,
                { color: colors.primary },
              ]}
            >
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
          <Pressable
            onPress={close}
            disabled={isSaving}
            hitSlop={12}
            style={styles.headerButton}
          >
            <Text
              style={[
                styles.headerButtonText,
                { color: colors.primary },
              ]}
            >
              Cancel
            </Text>
          </Pressable>

          <Text
            style={[
              styles.headerTitle,
              { color: colors.text },
            ]}
          >
            Edit Task
          </Text>

          <View style={styles.headerButton} />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          <Text
            style={[
              styles.title,
              { color: colors.text },
            ]}
          >
            Edit Your Task
          </Text>

          <Text
            style={[
              styles.subtitle,
              { color: colors.muted },
            ]}
          >
            Update the information for your task.
          </Text>

          <FormField
            label="Task Title"
            placeholder="Task title"
            value={values.title}
            onChangeText={(value) => setField("title", value)}
            autoCapitalize="sentences"
            returnKeyType="next"
            submitBehavior="submit"
            inputRef={titleRef}
            onSubmitEditing={() => descriptionRef.current?.focus()}
            error={errors.title}
          />

          <FormField
            label="Description"
            placeholder="Description"
            value={values.description}
            onChangeText={(value) => setField("description", value)}
            multiline
            textAlignVertical="top"
            style={styles.descriptionInput}
            returnKeyType="next"
            submitBehavior="submit"
            inputRef={descriptionRef}
            onSubmitEditing={() => subjectRef.current?.focus()}
          />

          <FormField
            label="Subject"
            placeholder="Subject"
            value={values.subject}
            onChangeText={(value) => setField("subject", value)}
            autoCapitalize="sentences"
            returnKeyType="next"
            submitBehavior="submit"
            inputRef={subjectRef}
            onSubmitEditing={() => dueDateRef.current?.focus()}
            error={errors.subject}
          />

          <FormField
            label="Due Date"
            placeholder="YYYY-MM-DD"
            value={values.dueDate}
            onChangeText={(value) => setField("dueDate", value)}
            keyboardType="numbers-and-punctuation"
            returnKeyType="done"
            inputRef={dueDateRef}
            error={errors.dueDate}
          />

          <FormField
            label="Study Duration (hours)"
            placeholder="e.g. 2 or 1,5"
            value={values.studyDuration}
            onChangeText={(value) => setField("studyDuration", value)}
            keyboardType="decimal-pad"
            error={errors.studyDuration}
          />

          <View style={styles.section}>
            <Text
              style={[
                styles.sectionLabel,
                { color: colors.text },
              ]}
            >
              Priority
            </Text>

            <View style={styles.priorityContainer}>
              {priorities.map((priority) => {
                const selected = values.priority === priority;

                return (
                  <Pressable
                    key={priority}
                    onPress={() => setField("priority", priority)}
                    style={[
                      styles.priorityChip,
                      {
                        backgroundColor: selected
                          ? colors.primary
                          : colors.card,
                        borderColor: selected
                          ? colors.primary
                          : colors.muted,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.priorityText,
                        {
                          color: selected
                            ? colors.background
                            : colors.text,
                        },
                      ]}
                    >
                      {priority}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View
            style={[
              styles.notesToggle,
              { backgroundColor: colors.card },
            ]}
          >
            <View style={styles.notesTextContainer}>
              <Text
                style={[
                  styles.notesTitle,
                  { color: colors.text },
                ]}
              >
                Add Notes
              </Text>

              <Text
                style={[
                  styles.notesSubtitle,
                  { color: colors.muted },
                ]}
              >
                Add optional notes to your task.
              </Text>
            </View>

            <Switch
              value={notesEnabled}
              onValueChange={setNotesEnabled}
              trackColor={{
                false: colors.muted,
                true: colors.primary,
              }}
              thumbColor={colors.background}
            />
          </View>

          {notesEnabled && (
            <FormField
              label="Notes"
              placeholder="Write your notes here..."
              value={values.notes}
              onChangeText={(value) => setField("notes", value)}
              multiline
              textAlignVertical="top"
              style={styles.descriptionInput}
            />
          )}
        </ScrollView>

        <View
          style={[
            styles.footer,
            {
              backgroundColor: colors.background,
              borderTopColor: colors.muted,
            },
          ]}
        >
          <Pressable
            onPress={handleSave}
            disabled={isSaving}
            style={({ pressed }) => [
              styles.saveButton,
              {
                backgroundColor: colors.primary,
                opacity: isSaving ? 0.6 : pressed ? 0.75 : 1,
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel="Save task changes"
          >
            {isSaving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveButtonText}>
                Save Changes
              </Text>
            )}
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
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
  headerButtonText: {
    fontSize: 16,
    fontWeight: "700",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  content: {
    flexGrow: 1,
    padding: 24,
    paddingBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 25,
  },
  descriptionInput: {
    minHeight: 110,
    textAlignVertical: "top",
  },
  section: {
    marginTop: 12,
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 10,
  },
  priorityContainer: {
    flexDirection: "row",
    gap: 10,
  },
  priorityChip: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  priorityText: {
    fontSize: 14,
    fontWeight: "600",
  },
  notesToggle: {
    minHeight: 70,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  notesTextContainer: {
    flex: 1,
  },
  notesTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  notesSubtitle: {
    fontSize: 13,
    marginTop: 4,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  saveButton: {
    width: "100%",
    minHeight: 54,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  notFoundText: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },
  backText: {
    fontSize: 16,
    fontWeight: "700",
  },
});

