
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../hooks/useTheme";
import { useTaskStore } from "../store/taskStore";

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getCalendarDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  // Monday = 0, Sunday = 6
  const startDay = (firstDay.getDay() + 6) % 7;
  const totalDays = lastDay.getDate();

  const days: (number | null)[] = [];

  for (let i = 0; i < startDay; i++) {
    days.push(null);
  }

  for (let day = 1; day <= totalDays; day++) {
    days.push(day);
  }

  while (days.length % 7 !== 0) {
    days.push(null);
  }

  return days;
}

export default function TodayScreen() {
  const { colors } = useTheme();

  const tasks = useTaskStore((state) => state.tasks);
  const hydrated = useTaskStore((state) => state.hydrated);

  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(formatDate(today));

  const calendarDays = useMemo(
    () => getCalendarDays(currentYear, currentMonth),
    [currentYear, currentMonth]
  );

  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((year) => year - 1);
    } else {
      setCurrentMonth((month) => month - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((year) => year + 1);
    } else {
      setCurrentMonth((month) => month + 1);
    }
  };

  const selectedTasks = tasks.filter(
    (task) =>
      task.dueDate !== "Not set" &&
      task.dueDate === selectedDate
  );

  const getTasksForDate = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    const dateString = formatDate(date);

    return tasks.filter(
      (task) =>
        task.dueDate !== "Not set" &&
        task.dueDate === dateString
    );
  };

  const isToday = (day: number) => {
    return (
      day === today.getDate() &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear()
    );
  };

  // Wait until persisted tasks are loaded from device storage
  if (!hydrated) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          {
            backgroundColor: colors.background,
            justifyContent: "center",
            alignItems: "center",
          },
        ]}
      >
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ color: colors.muted, marginTop: 12 }}>
          Loading StudyFlow...
        </Text>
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
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text
              style={[
                styles.title,
                { color: colors.text },
              ]}
            >
              Calendar
            </Text>

            <Text
              style={[
                styles.subtitle,
                { color: colors.muted },
              ]}
            >
              Plan your study schedule
            </Text>
          </View>

          <View
            style={[
              styles.calendarIcon,
              { backgroundColor: colors.primary },
            ]}
          >
            <Ionicons
              name="calendar-outline"
              size={25}
              color="#FFFFFF"
            />
          </View>
        </View>

        {/* MONTH NAVIGATION */}
        <View
          style={[
            styles.monthHeader,
            {
              backgroundColor: colors.card,
              borderColor: colors.muted,
            },
          ]}
        >
          <Pressable
            onPress={goToPreviousMonth}
            style={styles.arrowButton}
          >
            <Ionicons
              name="chevron-back"
              size={22}
              color={colors.text}
            />
          </Pressable>

          <Text
            style={[
              styles.monthTitle,
              { color: colors.text },
            ]}
          >
            {MONTHS[currentMonth]} {currentYear}
          </Text>

          <Pressable
            onPress={goToNextMonth}
            style={styles.arrowButton}
          >
            <Ionicons
              name="chevron-forward"
              size={22}
              color={colors.text}
            />
          </Pressable>
        </View>

        {/* CALENDAR */}
        <View
          style={[
            styles.calendarCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.muted,
            },
          ]}
        >
          {/* WEEK DAYS */}
          <View style={styles.weekRow}>
            {WEEK_DAYS.map((day) => (
              <View key={day} style={styles.weekDay}>
                <Text
                  style={[
                    styles.weekDayText,
                    { color: colors.muted },
                  ]}
                >
                  {day}
                </Text>
              </View>
            ))}
          </View>

          {/* DAYS */}
          <View style={styles.daysGrid}>
            {calendarDays.map((day, index) => {
              if (day === null) {
                return (
                  <View
                    key={`empty-${index}`}
                    style={styles.dayCell}
                  />
                );
              }

              const date = new Date(
                currentYear,
                currentMonth,
                day
              );

              const dateString = formatDate(date);
              const dayTasks = getTasksForDate(day);
              const selected = dateString === selectedDate;
              const todayDay = isToday(day);

              return (
                <Pressable
                  key={dateString}
                  onPress={() => setSelectedDate(dateString)}
                  style={styles.dayCell}
                >
                  <View
                    style={[
                      styles.dayCircle,
                      selected && {
                        backgroundColor: colors.primary,
                      },
                      todayDay &&
                        !selected && {
                          borderColor: colors.primary,
                          borderWidth: 2,
                        },
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        {
                          color: selected
                            ? "#FFFFFF"
                            : colors.text,
                        },
                      ]}
                    >
                      {day}
                    </Text>
                  </View>

                  {dayTasks.length > 0 && (
                    <View
                      style={[
                        styles.taskDot,
                        {
                          backgroundColor: selected
                            ? "#FFFFFF"
                            : colors.primary,
                        },
                      ]}
                    />
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* SELECTED DATE */}
        <View style={styles.selectedHeader}>
          <View>
            <Text
              style={[
                styles.selectedTitle,
                { color: colors.text },
              ]}
            >
              {selectedDate === formatDate(today)
                ? "Today"
                : selectedDate}
            </Text>

            <Text
              style={[
                styles.selectedSubtitle,
                { color: colors.muted },
              ]}
            >
              {selectedTasks.length === 0
                ? "No tasks scheduled"
                : `${selectedTasks.length} ${
                    selectedTasks.length === 1
                      ? "task"
                      : "tasks"
                  } scheduled`}
            </Text>
          </View>
        </View>

        {/* TASKS FOR SELECTED DAY */}
        {selectedTasks.length > 0 ? (
          selectedTasks.map((task) => (
            <Pressable
              key={task.id}
              style={[
                styles.taskCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.muted,
                },
              ]}
            >
              <View
                style={[
                  styles.taskIcon,
                  { backgroundColor: colors.primary },
                ]}
              >
                <Ionicons
                  name="book-outline"
                  size={21}
                  color="#FFFFFF"
                />
              </View>

              <View style={styles.taskInfo}>
                <Text
                  style={[
                    styles.taskTitle,
                    { color: colors.text },
                  ]}
                >
                  {task.title}
                </Text>

                <Text
                  style={[
                    styles.taskSubject,
                    { color: colors.muted },
                  ]}
                >
                  {task.subject}
                </Text>
              </View>

              <View
                style={[
                  styles.priorityBadge,
                  task.priority === "High" &&
                    styles.highPriority,
                  task.priority === "Medium" &&
                    styles.mediumPriority,
                  task.priority === "Low" &&
                    styles.lowPriority,
                ]}
              >
                <Text style={styles.priorityText}>
                  {task.priority}
                </Text>
              </View>
            </Pressable>
          ))
        ) : (
          <View
            style={[
              styles.emptyCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.muted,
              },
            ]}
          >
            <Ionicons
              name="checkmark-circle-outline"
              size={40}
              color={colors.primary}
            />

            <Text
              style={[
                styles.emptyTitle,
                { color: colors.text },
              ]}
            >
              Nothing scheduled
            </Text>

            <Text
              style={[
                styles.emptyText,
                { color: colors.muted },
              ]}
            >
              You have no tasks planned for this day.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
  },

  subtitle: {
    fontSize: 15,
    marginTop: 5,
  },

  calendarIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  monthHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 18,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginBottom: 15,
  },

  monthTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  arrowButton: {
    width: 42,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
  },

  calendarCard: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 15,
  },

  weekRow: {
    flexDirection: "row",
    marginBottom: 8,
  },

  weekDay: {
    flex: 1,
    alignItems: "center",
  },

  weekDayText: {
    fontSize: 12,
    fontWeight: "700",
  },

  daysGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  dayCell: {
    width: "14.2857%",
    height: 54,
    alignItems: "center",
    justifyContent: "center",
  },

  dayCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },

  dayText: {
    fontSize: 15,
    fontWeight: "600",
  },

  taskDot: {
    position: "absolute",
    bottom: 2,
    width: 5,
    height: 5,
    borderRadius: 3,
  },

  selectedHeader: {
    marginTop: 30,
    marginBottom: 15,
  },

  selectedTitle: {
    fontSize: 24,
    fontWeight: "800",
  },

  selectedSubtitle: {
    fontSize: 14,
    marginTop: 4,
  },

  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },

  taskIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  taskInfo: {
    flex: 1,
  },

  taskTitle: {
    fontSize: 15,
    fontWeight: "700",
  },

  taskSubject: {
    fontSize: 13,
    marginTop: 4,
  },

  priorityBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
  },

  highPriority: {
    backgroundColor: "#FEE2E2",
  },

  mediumPriority: {
    backgroundColor: "#FEF3C7",
  },

  lowPriority: {
    backgroundColor: "#DCFCE7",
  },

  priorityText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#334155",
  },

  emptyCard: {
    alignItems: "center",
    borderRadius: 18,
    borderWidth: 1,
    padding: 30,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 10,
  },

  emptyText: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 5,
  },
});
