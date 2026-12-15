
import { useRef, useState, type ComponentRef } from "react";
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    View,
} from "react-native";

import { useTheme } from "../hooks/useTheme";
import {
    validateTask,
    type TaskFormErrors,
    type TaskFormValues,
} from "../utils/validateTask";
import FormField from "./FormField";

type TextInputRef = ComponentRef<typeof TextInput>;

type TaskFormProps = {
  initialValues: TaskFormValues;
  submitLabel: string;
  onSubmit: (values: TaskFormValues) => Promise<void> | void;
};

const priorities: Array<"Low" | "Medium" | "High"> = [
  "Low",
  "Medium",
  "High",
];

export default function TaskForm({
  initialValues,
  submitLabel,
  onSubmit,
}: TaskFormProps) {
  const { colors } = useTheme();

  const [values, setValues] = useState(initialValues);
  const [notesEnabled, setNotesEnabled] = useState(
    Boolean(initialValues.notes)
  );
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const savingLock = useRef(false);

  const titleRef = useRef<TextInputRef>(null);
  const descriptionRef = useRef<TextInputRef>(null);
  const subjectRef = useRef<TextInputRef>(null);
  const dueDateRef = useRef<TextInputRef>(null);

  const validationValues = {
    ...values,
    dueDate:
      values.dueDate.trim() === initialValues.dueDate.trim()
        ? ""
        : values.dueDate,
  };

  const errors: TaskFormErrors = hasSubmitted
    ? validateTask(validationValues)
    : {};

  const setField = (
    key: keyof TaskFormValues,
    value: string
  ) => {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const handleSubmit = async () => {
    if (savingLock.current) return;

    setHasSubmitted(true);

    const validationErrors = validateTask(validationValues);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    savingLock.current = true;
    setIsSaving(true);

    try {
      await onSubmit({
        ...values,
        title: values.title.trim(),
        description:
          values.description.trim() || "No description added.",
        subject: values.subject.trim(),
        dueDate: values.dueDate.trim(),
        notes: notesEnabled ? values.notes.trim() : "",
        studyDuration: values.studyDuration.trim(),
      });
    } catch (error) {
      console.error("Could not save task:", error);
      savingLock.current = false;
      setIsSaving(false);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        {submitLabel === "Done" ? "Create New Task" : "Edit Your Task"}
      </Text>

      <Text style={[styles.subtitle, { color: colors.muted }]}>
        {submitLabel === "Done"
          ? "Add a new task to your StudyFlow planner."
          : "Update the information for your task."}
      </Text>

      <FormField
        label="Task Title"
        placeholder="Task title"
        value={values.title}
        onChangeText={(v) => setField("title", v)}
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
        onChangeText={(v) => setField("description", v)}
        multiline
        textAlignVertical="top"
        style={styles.description}
        returnKeyType="next"
        submitBehavior="submit"
        inputRef={descriptionRef}
        onSubmitEditing={() => subjectRef.current?.focus()}
      />

      <FormField
        label="Subject"
        placeholder="Subject"
        value={values.subject}
        onChangeText={(v) => setField("subject", v)}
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
        onChangeText={(v) => setField("dueDate", v)}
        keyboardType="numbers-and-punctuation"
        returnKeyType="done"
        inputRef={dueDateRef}
        error={errors.dueDate}
      />

      <FormField
        label="Study Duration (hours)"
        placeholder="e.g. 2 or 1,5"
        value={values.studyDuration}
        onChangeText={(v) => setField("studyDuration", v)}
        keyboardType="decimal-pad"
        error={errors.studyDuration}
      />

      <View style={styles.section}>
        <Text style={[styles.sectionLabel, { color: colors.text }]}>
          Priority
        </Text>

        <View style={styles.priorityContainer}>
          {priorities.map((priority) => {
            const selected = values.priority === priority;

            return (
              <Pressable
                key={priority}
                onPress={() => setField("priority", priority)}
                accessibilityRole="button"
                accessibilityState={{ selected }}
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
                  style={{
                    color: selected ? colors.background : colors.text,
                    fontWeight: "600",
                  }}
                >
                  {priority}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={[styles.notesToggle, { backgroundColor: colors.card }]}>
        <View style={styles.notesText}>
          <Text style={{ color: colors.text, fontWeight: "600" }}>
            Add Notes
          </Text>
          <Text style={{ color: colors.muted, marginTop: 4 }}>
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
          onChangeText={(v) => setField("notes", v)}
          multiline
          textAlignVertical="top"
          style={styles.description}
        />
      )}

      <Pressable
        onPress={handleSubmit}
        disabled={isSaving}
        style={[
          styles.submitButton,
          { backgroundColor: colors.primary },
        ]}
      >
        {isSaving ? (
          <ActivityIndicator color={colors.background} />
        ) : (
          <Text style={{ color: colors.background, fontWeight: "700" }}>
            {submitLabel}
          </Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: 24,
    paddingBottom: 50,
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
  description: {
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
  notesToggle: {
    minHeight: 70,
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  notesText: {
    flex: 1,
  },
  submitButton: {
    minHeight: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },
});

