
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

import { useShallow } from "zustand/react/shallow";
import { useTheme } from "../hooks/useTheme";
import { useTaskStore } from "../store/taskStore";
import { Task } from "../types/Task";
import TaskCard from "./TaskCard";

type FilterType = "All" | "High" | "Medium" | "Low";
type SortType = "Newest" | "Longest";

const filters: FilterType[] = ["All", "High", "Medium", "Low"];
const sortOptions: SortType[] = ["Newest", "Longest"];

type TaskListProps = {
  scrollEnabled?: boolean;
};

export default function TaskList({
  scrollEnabled = false,
}: TaskListProps) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();

  const { tasks, hydrated } = useTaskStore(
    useShallow((state) => ({
      tasks: state.tasks,
      hydrated: state.hydrated,
    }))
  );

  const deleteTask = useTaskStore((state) => state.deleteTask);

  const [selectedFilter, setSelectedFilter] =
    useState<FilterType>("All");
  const [selectedSort, setSelectedSort] =
    useState<SortType>("Newest");

  const columns =
    width >= 900 ? 3 : width >= 600 ? 2 : 1;

  const horizontalPadding = width >= 600 ? 32 : 20;
  const gap = 16;

  const cardWidth =
    columns === 1
      ? "100%"
      : (width -
          horizontalPadding * 2 -
          gap * (columns - 1)) /
        columns;

  const visibleTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      return (
        selectedFilter === "All" ||
        task.priority === selectedFilter
      );
    });

    return [...filtered].sort((a, b) => {
      if (selectedSort === "Newest") {
        return b.id - a.id;
      }

      return (
        (b.studyDuration ?? 0) -
        (a.studyDuration ?? 0)
      );
    });
  }, [tasks, selectedFilter, selectedSort]);

  const handleTaskPress = (task: Task) => {
    router.push(`/task/${task.id}`);
  };

  const confirmDelete = (task: Task) => {
    Alert.alert(
      "Delete task?",
      `"${task.title}" will be removed.`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteTask(task.id),
        },
      ]
    );
  };

  const renderTask = ({ item }: { item: Task }) => (
    <View style={{ width: cardWidth }}>
      <TaskCard
        task={item}
        onPress={() => handleTaskPress(item)}
        onLongPress={() => confirmDelete(item)}
      />
    </View>
  );

  const renderFilters = () => (
    <View>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Filter by priority
      </Text>

      <View style={styles.filterContainer}>
        {filters.map((filter) => {
          const selected = selectedFilter === filter;

          return (
            <Pressable
              key={filter}
              onPress={() => setSelectedFilter(filter)}
              style={[
                styles.chip,
                {
                  backgroundColor: selected
                    ? colors.primary
                    : colors.card,
                  borderColor: colors.primary,
                },
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected }}
            >
              <Text
                style={{
                  color: selected ? "#FFFFFF" : colors.text,
                  fontWeight: "600",
                }}
              >
                {filter}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Sort tasks
      </Text>

      <View style={styles.filterContainer}>
        {sortOptions.map((option) => {
          const selected = selectedSort === option;

          return (
            <Pressable
              key={option}
              onPress={() => setSelectedSort(option)}
              style={[
                styles.chip,
                {
                  backgroundColor: selected
                    ? colors.primary
                    : colors.card,
                  borderColor: colors.primary,
                },
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected }}
            >
              <Text
                style={{
                  color: selected ? "#FFFFFF" : colors.text,
                  fontWeight: "600",
                }}
              >
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  const renderLoading = () => (
    <View style={styles.stateContainer}>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={[styles.stateText, { color: colors.muted }]}>
        Loading tasks...
      </Text>
    </View>
  );

  const renderEmpty = () => {
    const hasNoTasks = tasks.length === 0;

    return (
      <View style={styles.stateContainer}>
        <Text style={[styles.emptyTitle, { color: colors.text }]}>
          {hasNoTasks
            ? "No tasks yet"
            : `No ${selectedFilter.toLowerCase()} tasks`}
        </Text>

        <Text style={[styles.stateText, { color: colors.muted }]}>
          {hasNoTasks
            ? "Your task list is currently empty."
            : "Choose another priority filter."}
        </Text>
      </View>
    );
  };

  if (!hydrated) {
    return renderLoading();
  }

  return (
    <FlatList
      data={visibleTasks}
      renderItem={renderTask}
      keyExtractor={(item) => item.id.toString()}
      numColumns={columns}
      key={columns}
      columnWrapperStyle={
        columns > 1 ? styles.columnWrapper : undefined
      }
      ListHeaderComponent={renderFilters}
      ListEmptyComponent={renderEmpty}
      scrollEnabled={scrollEnabled}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={
        scrollEnabled ? styles.scrollContent : undefined
      }
    />
  );
}

const styles = StyleSheet.create({
  columnWrapper: {
    gap: 16,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 10,
  },
  filterContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 18,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
  },
  stateContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 50,
    paddingHorizontal: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  stateText: {
    fontSize: 14,
    marginTop: 12,
    textAlign: "center",
  },
});

