import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import TaskList from "../components/TaskList";
import { useTasks } from "../context/TaskContext";
import { useTheme } from "../hooks/useTheme";

export default function Index() {
  const { colors } = useTheme();
  const { tasks } = useTasks();
  const { width } = useWindowDimensions();

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks =
    tasks.length - completedTasks;

  const highPriorityTasks = tasks.filter(
    (task) =>
      task.priority === "High" && !task.completed
  ).length;

  const horizontalPadding =
    width >= 600 ? 32 : 20;

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.content,
          {
            paddingHorizontal: horizontalPadding,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.topHeader}>
          <View style={styles.brandContainer}>
            <View
              style={[
                styles.logoBox,
                {
                  backgroundColor:
                    colors.primary,
                },
              ]}
            >
              <Ionicons
                name="school-outline"
                size={30}
                color="#FFFFFF"
              />
            </View>

            <View
              style={styles.brandTextContainer}
            >
              <Text
                style={[
                  styles.logoText,
                  {
                    color: colors.text,
                  },
                ]}
                numberOfLines={1}
              >
                StudyFlow
              </Text>

              <Text
                style={[
                  styles.logoSubtitle,
                  {
                    color: colors.muted,
                  },
                ]}
                numberOfLines={1}
              >
                Your personal student planner
              </Text>
            </View>
          </View>

          <View style={styles.headerActions}>
            <Pressable
              style={({ pressed }) => [
                styles.iconButton,
                {
                  backgroundColor:
                    colors.card,
                  borderColor: colors.muted,
                },
                pressed && styles.pressed,
              ]}
              onPress={() =>
                router.push("/notifications")
              }
            >
              <Ionicons
                name="notifications-outline"
                size={22}
                color={colors.text}
              />

              <View
                style={styles.notificationDot}
              />
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.profileButton,
                {
                  backgroundColor:
                    colors.primary,
                },
                pressed && styles.pressed,
              ]}
              onPress={() =>
                router.push("/profile")
              }
            >
              <Text
                style={styles.profileLetter}
              >
                D
              </Text>
            </Pressable>
          </View>
        </View>

        {/* HERO */}
        <View
          style={[
            styles.hero,
            {
              backgroundColor:
                colors.primary,
            },
          ]}
        >
          <View style={styles.heroContent}>
            <Text style={styles.heroSmallText}>
              YOUR STUDY SPACE
            </Text>

            <Text style={styles.heroTitle}>
              Welcome back! 👋
            </Text>

            <Text
              style={styles.heroDescription}
            >
              Stay organized, keep track of
              your tasks, and make progress
              toward your academic goals.
            </Text>

            {highPriorityTasks > 0 && (
              <View
                style={styles.priorityBadge}
              >
                <Ionicons
                  name="flash-outline"
                  size={20}
                  color="#FFFFFF"
                />

                <Text
                  style={styles.priorityText}
                >
                  {highPriorityTasks} high priority{" "}
                  {highPriorityTasks === 1
                    ? "task"
                    : "tasks"}{" "}
                  need your attention
                </Text>
              </View>
            )}
          </View>

          <Ionicons
            name="book-outline"
            size={150}
            color="rgba(255,255,255,0.12)"
            style={styles.heroIcon}
          />
        </View>

        {/* OVERVIEW */}
        <View style={styles.overviewHeader}>
          <View
            style={styles.overviewTextContainer}
          >
            <Text
              style={[
                styles.sectionTitle,
                {
                  color: colors.text,
                },
              ]}
            >
              Your overview
            </Text>

            <Text
              style={[
                styles.sectionSubtitle,
                {
                  color: colors.muted,
                },
              ]}
              numberOfLines={2}
            >
              A quick look at your study
              progress
            </Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.todayButton,
              pressed && styles.pressed,
            ]}
            onPress={() =>
              router.push("/today")
            }
          >
            <Ionicons
              name="calendar-outline"
              size={18}
              color={colors.primary}
            />

            <Text
              style={[
                styles.todayText,
                {
                  color: colors.primary,
                },
              ]}
            >
              Today
            </Text>
          </Pressable>
        </View>

        {/* STATS */}
        <View style={styles.statsContainer}>
          <View
            style={[
              styles.statCard,
              styles.totalCard,
            ]}
          >
            <View style={styles.statTopRow}>
              <View style={styles.totalIcon}>
                <Ionicons
                  name="layers-outline"
                  size={25}
                  color="#5B4FE9"
                />
              </View>

              <Ionicons
                name="arrow-up-outline"
                size={24}
                color="#64748B"
              />
            </View>

            <Text style={styles.statNumber}>
              {tasks.length}
            </Text>

            <Text style={styles.statLabel}>
              Total Tasks
            </Text>
          </View>

          <View
            style={[
              styles.statCard,
              styles.pendingCard,
            ]}
          >
            <View style={styles.statTopRow}>
              <View style={styles.pendingIcon}>
                <Ionicons
                  name="time-outline"
                  size={25}
                  color="#F59E0B"
                />
              </View>

              <Ionicons
                name="arrow-forward-outline"
                size={24}
                color="#64748B"
              />
            </View>

            <Text style={styles.statNumber}>
              {pendingTasks}
            </Text>

            <Text style={styles.statLabel}>
              Pending
            </Text>
          </View>

          <View
            style={[
              styles.statCard,
              styles.completedCard,
            ]}
          >
            <View style={styles.statTopRow}>
              <View
                style={styles.completedIcon}
              >
                <Ionicons
                  name="checkmark-circle-outline"
                  size={25}
                  color="#16A34A"
                />
              </View>

              <Ionicons
                name="checkmark-outline"
                size={24}
                color="#64748B"
              />
            </View>

            <Text style={styles.statNumber}>
              {completedTasks}
            </Text>

            <Text style={styles.statLabel}>
              Completed
            </Text>
          </View>
        </View>

        {/* MY TASKS HEADER */}
        <View style={styles.tasksHeader}>
          <View style={styles.tasksTitleRow}>
            <Pressable
              style={[
                styles.tasksIcon,
                {
                  backgroundColor:
                    "#E8EEF6",
                },
              ]}
              onPress={() =>
                router.push("/(tabs)/tasks")
              }
              hitSlop={10}
            >
              <Ionicons
                name="list-outline"
                size={30}
                color={colors.primary}
              />
            </Pressable>

            <View
              style={styles.tasksTextContainer}
            >
              <Text
                style={[
                  styles.tasksTitle,
                  {
                    color: colors.text,
                  },
                ]}
              >
                My Tasks
              </Text>

              <Text
                style={[
                  styles.tasksSubtitle,
                  {
                    color: colors.muted,
                  },
                ]}
              >
                Stay on top of your assignments
              </Text>
            </View>

            {/* ADD TASK BUTTON */}
            <Pressable
              style={({ pressed }) => [
                styles.addTaskButton,
                {
                  backgroundColor:
                    colors.primary,
                },
                pressed && styles.pressed,
              ]}
              onPress={() =>
                router.push("/new-task")
              }
            >
              <Ionicons
                name="add"
                size={22}
                color="#FFFFFF"
              />

              <Text style={styles.addTaskText}>
                Add
              </Text>
            </Pressable>
          </View>
        </View>

        {/* TASK LIST */}
        <View style={styles.taskListContainer}>
          <TaskList
            tasks={tasks}
            scrollEnabled={false}
          />
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },

  container: {
    flex: 1,
  },

  content: {
    paddingTop: 20,
    paddingBottom: 30,
  },

  /* HEADER */

  topHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 35,
  },

  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    minWidth: 0,
  },

  brandTextContainer: {
    flex: 1,
    minWidth: 0,
  },

  logoBox: {
    width: 58,
    height: 58,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  logoText: {
    fontSize: 24,
    fontWeight: "800",
  },

  logoSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginLeft: 8,
  },

  iconButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  notificationDot: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#0B4A7F",
  },

  profileButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
  },

  profileLetter: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },

  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },

  /* HERO */

  hero: {
    minHeight: 350,
    borderRadius: 38,
    padding: 40,
    marginBottom: 45,
    overflow: "hidden",
    position: "relative",
  },

  heroContent: {
    maxWidth: 850,
    zIndex: 2,
  },

  heroSmallText: {
    color: "#D7E6F5",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 4,
    marginBottom: 25,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 52,
    fontWeight: "800",
    marginBottom: 18,
  },

  heroDescription: {
    color: "#FFFFFF",
    fontSize: 20,
    lineHeight: 30,
    maxWidth: 900,
    opacity: 0.95,
  },

  priorityBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor:
      "rgba(255,255,255,0.16)",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginTop: 28,
  },

  priorityText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 9,
  },

  heroIcon: {
    position: "absolute",
    right: 25,
    bottom: -15,
  },

  /* OVERVIEW */

  overviewHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 22,
  },

  overviewTextContainer: {
    flex: 1,
    minWidth: 0,
  },

  sectionTitle: {
    fontSize: 36,
    fontWeight: "800",
  },

  sectionSubtitle: {
    fontSize: 17,
    marginTop: 5,
  },

  todayButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEF3FF",
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: 16,
    marginLeft: 12,
  },

  todayText: {
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 8,
  },

  /* STATS */

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 20,
    marginBottom: 55,
  },

  statCard: {
    flex: 1,
    minHeight: 250,
    borderRadius: 28,
    padding: 30,
  },

  totalCard: {
    backgroundColor: "#EEE9FF",
  },

  pendingCard: {
    backgroundColor: "#FFF4DD",
  },

  completedCard: {
    backgroundColor: "#E3F8EC",
  },

  statTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  totalIcon: {
    width: 62,
    height: 62,
    borderRadius: 18,
    backgroundColor: "#DDD5FF",
    alignItems: "center",
    justifyContent: "center",
  },

  pendingIcon: {
    width: 62,
    height: 62,
    borderRadius: 18,
    backgroundColor: "#FFE7AC",
    alignItems: "center",
    justifyContent: "center",
  },

  completedIcon: {
    width: 62,
    height: 62,
    borderRadius: 18,
    backgroundColor: "#CFF0DC",
    alignItems: "center",
    justifyContent: "center",
  },

  statNumber: {
    fontSize: 48,
    fontWeight: "800",
    color: "#172033",
    marginTop: 35,
  },

  statLabel: {
    fontSize: 17,
    fontWeight: "600",
    color: "#64748B",
    marginTop: 5,
  },

  /* TASKS */

  tasksHeader: {
    marginBottom: 20,
  },

  tasksTitleRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  tasksIcon: {
    width: 62,
    height: 62,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },

  tasksTextContainer: {
    flex: 1,
    minWidth: 0,
  },

  tasksTitle: {
    fontSize: 36,
    fontWeight: "800",
  },

  tasksSubtitle: {
    fontSize: 16,
    marginTop: 3,
  },

  addTaskButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginLeft: 12,
  },

  addTaskText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    marginLeft: 5,
  },

  taskListContainer: {
    width: "100%",
  },

  bottomSpace: {
    height: 40,
  },
});