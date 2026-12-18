
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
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

  // Zustand selectors with useShallow (Lab 10 - Task 7)
  const { tasks, status } = useTaskStore(
    useShallow((state) => ({
      tasks: state.tasks,
      status: state.status,
    }))
  );

  const error = useTaskStore((state) => state.error);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const refresh = useTaskStore((state) => state.refresh);
  const load = useTaskStore((state) => state.load);

  const [refreshing, setRefreshing] = useState(false);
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

  const handleRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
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

  const renderError = () => (
    <View style={styles.stateContainer}>
      <Text style={[styles.emptyTitle, { color: colors.text }]}>
        Could not load tasks
      </Text>

      <Text style={[styles.stateText, { color: colors.muted }]}>
        {error}
      </Text>

      <Pressable
        onPress={load}
        style={[
          styles.retryButton,
          { backgroundColor: colors.primary },
        ]}
        accessibilityRole="button"
        accessibilityLabel="Try again to load tasks"
      >
        <Text style={styles.retryText}>Try again</Text>
      </Pressable>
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

  if (status === "idle" || status === "loading") {
    return renderLoading();
  }

  if (status === "error" && tasks.length === 0) {
    return renderError();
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
      ListHeaderComponent={
        <>
          {renderFilters()}
          {error ? (
            <View style={styles.errorBanner}>
              <Text style={[styles.stateText, { color: colors.danger }]}>
                {error}
              </Text>
              <Pressable onPress={load}>
                <Text style={{ color: colors.primary, fontWeight: "600" }}>
                  Try again
                </Text>
              </Pressable>
            </View>
          ) : null}
        </>
      }
      ListEmptyComponent={renderEmpty}
      scrollEnabled={scrollEnabled}
      showsVerticalScrollIndicator={false}
      refreshControl={
        scrollEnabled ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        ) : undefined
      }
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
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 20,
  },
  retryText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  errorBanner: {
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },
});
