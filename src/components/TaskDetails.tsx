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

import { Task } from "../types/Task";

type TaskDetailsProps = {
  task: Task;
};

export default function TaskDetails({
  task,
}: TaskDetailsProps) {
  const { width } = useWindowDimensions();

  const isSmallScreen = width < 700;

  const priorityBackground =
    task.priority === "High"
      ? "#FFE4E8"
      : task.priority === "Medium"
      ? "#FFF2CC"
      : "#DCFCE7";

  const priorityColor =
    task.priority === "High"
      ? "#E5484D"
      : task.priority === "Medium"
      ? "#D97706"
      : "#16A34A";

  const statusBackground = task.completed
    ? "#DCFCE7"
    : "#FFF2CC";

  const statusColor = task.completed
    ? "#16A34A"
    : "#B45309";

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Top navigation */}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color="#24324A"
          />
        </Pressable>

        <View style={styles.topTitleContainer}>
          <Text style={styles.topTitle}>
            Task Details
          </Text>

          <Text style={styles.topSubtitle}>
            View your task information
          </Text>
        </View>
      </View>

      {/* Main header */}
      <View
        style={[
          styles.hero,
          isSmallScreen && styles.heroSmall,
        ]}
      >
        <View style={styles.heroIcon}>
          <Ionicons
            name="checkmark-circle-outline"
            size={48}
            color="#FFFFFF"
          />
        </View>

        <View style={styles.heroText}>
          <Text style={styles.eyebrow}>
            TASK DETAILS
          </Text>

          <Text
            style={[
              styles.title,
              isSmallScreen && styles.titleSmall,
            ]}
          >
            {task.title}
          </Text>

          <Text style={styles.heroDescription}>
            {task.completed
              ? "This task has been completed."
              : "Keep track of your task progress and details."}
          </Text>
        </View>
      </View>

      {/* Main information card */}
      <View style={styles.mainCard}>
        {/* Subject */}
        <View style={styles.subjectSection}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="book-outline"
              size={25}
              color="#4F46E5"
            />
          </View>

          <View style={styles.flexContent}>
            <Text style={styles.label}>SUBJECT</Text>

            <Text style={styles.subjectValue}>
              {task.subject}
            </Text>
          </View>
        </View>

        {/* Description */}
        <View style={styles.descriptionCard}>
          <View style={styles.descriptionHeader}>
            <View style={styles.smallIconContainer}>
              <Ionicons
                name="document-text-outline"
                size={22}
                color="#5B5BF7"
              />
            </View>

            <Text style={styles.label}>
              DESCRIPTION
            </Text>
          </View>

          <Text style={styles.description}>
            {task.description}
          </Text>
        </View>

        {/* Information cards */}
        <View
          style={[
            styles.infoRow,
            isSmallScreen && styles.infoColumn,
          ]}
        >
          {/* Due date */}
          <View style={styles.infoCard}>
            <View style={styles.infoIcon}>
              <Ionicons
                name="calendar-outline"
                size={23}
                color="#4F46E5"
              />
            </View>

            <View style={styles.infoContent}>
              <Text style={styles.label}>
                DUE DATE
              </Text>

              <Text style={styles.infoValue}>
                {task.dueDate}
              </Text>
            </View>
          </View>

          {/* Priority */}
          <View style={styles.infoCard}>
            <View style={styles.infoIcon}>
              <Ionicons
                name="flag-outline"
                size={23}
                color="#8B5CF6"
              />
            </View>

            <View style={styles.infoContent}>
              <Text style={styles.label}>
                PRIORITY
              </Text>

              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:
                      priorityBackground,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    { color: priorityColor },
                  ]}
                >
                  {task.priority}
                </Text>
              </View>
            </View>
          </View>

          {/* Status */}
          <View style={styles.infoCard}>
            <View style={styles.infoIcon}>
              <Ionicons
                name={
                  task.completed
                    ? "checkmark-circle-outline"
                    : "time-outline"
                }
                size={23}
                color="#5B5BF7"
              />
            </View>

            <View style={styles.infoContent}>
              <Text style={styles.label}>
                STATUS
              </Text>

              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:
                      statusBackground,
                  },
                ]}
              >
                <View
                  style={[
                    styles.statusDot,
                    {
                      backgroundColor: statusColor,
                    },
                  ]}
                />

                <Text
                  style={[
                    styles.badgeText,
                    { color: statusColor },
                  ]}
                >
                  {task.completed
                    ? "Completed"
                    : "Pending"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Notes */}
        {task.notes && (
          <View style={styles.notesCard}>
            <View style={styles.notesHeader}>
              <View style={styles.smallIconContainer}>
                <Ionicons
                  name="create-outline"
                  size={22}
                  color="#5B5BF7"
                />
              </View>

              <Text style={styles.label}>
                NOTES
              </Text>
            </View>

            <Text style={styles.notes}>
              {task.notes}
            </Text>
          </View>
        )}
      </View>

      {/* Bottom hint */}
      <View style={styles.bottomHint}>
        <Ionicons
          name="information-circle-outline"
          size={17}
          color="#7B87A4"
        />

        <Text style={styles.bottomHintText}>
          Stay organized and keep your tasks up to date.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F5F7FC",
  },

  content: {
    paddingHorizontal: 32,
    paddingTop: 28,
    paddingBottom: 50,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
  },

  backButton: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E1E5F2",
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#4F46E5",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },

  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },

  topTitleContainer: {
    marginLeft: 15,
  },

  topTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#24324A",
    textTransform: "capitalize",
  },

  topSubtitle: {
    fontSize: 12,
    color: "#7B87A4",
    marginTop: 2,
  },

  hero: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 28,
    paddingHorizontal: 4,
  },

  heroSmall: {
    alignItems: "flex-start",
  },

  heroIcon: {
    width: 92,
    height: 92,
    borderRadius: 25,
    backgroundColor: "#5B5BF7",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 24,

    shadowColor: "#5B5BF7",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 7,
  },

  heroText: {
    flex: 1,
  },

  eyebrow: {
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 2.2,
    color: "#5B5BF7",
    marginBottom: 7,
  },

  title: {
    fontSize: 36,
    lineHeight: 43,
    fontWeight: "900",
    color: "#172238",
  },

  titleSmall: {
    fontSize: 28,
    lineHeight: 35,
  },

  heroDescription: {
    fontSize: 14,
    color: "#7B87A4",
    marginTop: 7,
  },

  mainCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#DCE1F3",
    padding: 28,

    shadowColor: "#5662A5",
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.10,
    shadowRadius: 24,
    elevation: 4,
  },

  subjectSection: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 24,
    marginBottom: 22,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF0F7",
  },

  iconContainer: {
    width: 58,
    height: 58,
    borderRadius: 17,
    backgroundColor: "#EEF0FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },

  flexContent: {
    flex: 1,
  },

  label: {
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 1,
    color: "#63708C",
    marginBottom: 8,
  },

  subjectValue: {
    fontSize: 19,
    fontWeight: "800",
    color: "#172238",
  },

  descriptionCard: {
    backgroundColor: "#F5F3FF",
    borderRadius: 18,
    padding: 20,
    marginBottom: 22,
  },

  descriptionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  smallIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#E8E7FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },

  description: {
    fontSize: 16,
    lineHeight: 25,
    color: "#25324A",
  },

  infoRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 22,
  },

  infoColumn: {
    flexDirection: "column",
  },

  infoCard: {
    flex: 1,
    minHeight: 128,
    backgroundColor: "#FAFBFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E2E5F3",
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
  },

  infoIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "#EEF0FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  infoContent: {
    flex: 1,
  },

  infoValue: {
    fontSize: 17,
    fontWeight: "800",
    color: "#172238",
  },

  badge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20,
  },

  badgeText: {
    fontSize: 13,
    fontWeight: "900",
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 7,
  },

  notesCard: {
    backgroundColor: "#F5F3FF",
    borderRadius: 18,
    padding: 20,
  },

  notesHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  notes: {
    fontSize: 15,
    lineHeight: 24,
    color: "#25324A",
  },

  bottomHint: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },

  bottomHintText: {
    fontSize: 12,
    color: "#7B87A4",
    marginLeft: 7,
  },
});