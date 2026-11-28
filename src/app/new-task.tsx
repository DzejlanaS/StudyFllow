import { router } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTasks } from "../context/TaskContext";
import { useTheme } from "../hooks/useTheme";

export default function NewTaskScreen() {
  const { colors } = useTheme();
  const { addTask } = useTasks();

  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");

  const close = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  const handleDone = () => {
    if (!title.trim()) {
      return;
    }

    addTask({
      title: title.trim(),
      description:
        description.trim() || "No description added.",
      subject: subject.trim() || "General",
      dueDate: dueDate.trim(),
    });

    close();
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      {/* HEADER */}
      <View
        style={[
          styles.header,
          {
            borderBottomColor: colors.muted,
          },
        ]}
      >
        <Pressable
          onPress={close}
          hitSlop={12}
          style={styles.headerButtonContainer}
        >
          <Text
            style={[
              styles.headerButton,
              {
                color: colors.primary,
              },
            ]}
          >
            Cancel
          </Text>
        </Pressable>

        <Text
          style={[
            styles.headerTitle,
            {
              color: colors.text,
            },
          ]}
        >
          New Task
        </Text>

        <Pressable
          onPress={handleDone}
          hitSlop={12}
          disabled={!title.trim()}
          style={styles.headerButtonContainer}
        >
          <Text
            style={[
              styles.headerButton,
              {
                color: title.trim()
                  ? colors.primary
                  : colors.muted,
              },
            ]}
          >
            Done
          </Text>
        </Pressable>
      </View>

      {/* CONTENT */}
      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            {
              color: colors.text,
            },
          ]}
        >
          Create New Task
        </Text>

        <Text
          style={[
            styles.subtitle,
            {
              color: colors.muted,
            },
          ]}
        >
          Add a new task to your StudyFlow planner.
        </Text>

        <TextInput
          placeholder="Task title"
          placeholderTextColor={colors.muted}
          value={title}
          onChangeText={setTitle}
          autoCapitalize="sentences"
          style={[
            styles.input,
            {
              color: colors.text,
              backgroundColor: colors.card,
              borderColor: colors.muted,
            },
          ]}
        />

        <TextInput
          placeholder="Description"
          placeholderTextColor={colors.muted}
          value={description}
          onChangeText={setDescription}
          multiline
          textAlignVertical="top"
          style={[
            styles.input,
            styles.descriptionInput,
            {
              color: colors.text,
              backgroundColor: colors.card,
              borderColor: colors.muted,
            },
          ]}
        />

        <TextInput
          placeholder="Subject"
          placeholderTextColor={colors.muted}
          value={subject}
          onChangeText={setSubject}
          autoCapitalize="sentences"
          style={[
            styles.input,
            {
              color: colors.text,
              backgroundColor: colors.card,
              borderColor: colors.muted,
            },
          ]}
        />

        <TextInput
          placeholder="Due Date (YYYY-MM-DD)"
          placeholderTextColor={colors.muted}
          value={dueDate}
          onChangeText={setDueDate}
          keyboardType="numbers-and-punctuation"
          style={[
            styles.input,
            {
              color: colors.text,
              backgroundColor: colors.card,
              borderColor: colors.muted,
            },
          ]}
        />
      </View>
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

  headerButtonContainer: {
    minWidth: 70,
    paddingVertical: 8,
  },

  headerButton: {
    fontSize: 16,
    fontWeight: "600",
  },

  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
  },

  content: {
    flex: 1,
    padding: 24,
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

  input: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 15,
  },

  descriptionInput: {
    minHeight: 110,
  },
});