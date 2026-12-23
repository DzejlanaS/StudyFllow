
import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../hooks/useTheme";
import { useTaskStore } from "../store/taskStore";

export default function ProfileScreen() {
  const { colors, theme, toggleTheme } = useTheme();
  const resetTasks = useTaskStore((state) => state.resetTasks);

  const isDark = theme === "dark";

  const handleResetTasks = () => {
    Alert.alert(
      "Reset Tasks",
      "Are you sure you want to reset all tasks? Your saved tasks will be deleted and the sample tasks will be restored.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            try {
              await resetTasks();

              Alert.alert(
                "Success",
                "Tasks have been successfully reset."
              );
            } catch {
              Alert.alert(
                "Error",
                "Could not reset tasks. Please try again."
              );
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <View style={styles.content}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: colors.primary },
          ]}
        >
          <Ionicons
            name="person"
            size={42}
            color="#FFFFFF"
          />
        </View>

        <Text
          style={[
            styles.title,
            { color: colors.text },
          ]}
        >
          Profile
        </Text>

        <Text
          style={[
            styles.subtitle,
            { color: colors.muted },
          ]}
        >
          Manage your StudyFlow profile
        </Text>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.muted,
            },
          ]}
        >
          <Text
            style={[
              styles.label,
              { color: colors.muted },
            ]}
          >
            Student
          </Text>

          <Text
            style={[
              styles.value,
              { color: colors.text },
            ]}
          >
            D
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.themeButton,
            {
              backgroundColor: colors.card,
              borderColor: colors.muted,
            },
            pressed && styles.pressed,
          ]}
          onPress={toggleTheme}
        >
          <View style={styles.themeLeft}>
            <Ionicons
              name={
                isDark
                  ? "moon-outline"
                  : "sunny-outline"
              }
              size={25}
              color={colors.primary}
            />

            <View>
              <Text
                style={[
                  styles.themeTitle,
                  { color: colors.text },
                ]}
              >
                Appearance
              </Text>

              <Text
                style={[
                  styles.themeSubtitle,
                  { color: colors.muted },
                ]}
              >
                {isDark ? "Dark Mode" : "Light Mode"}
              </Text>
            </View>
          </View>

          <Ionicons
            name="swap-horizontal-outline"
            size={24}
            color={colors.muted}
          />
        </Pressable>

        {/* RESET TASKS */}
        <Pressable
          style={({ pressed }) => [
            styles.resetButton,
            {
              backgroundColor: colors.card,
              borderColor: "#EF4444",
            },
            pressed && styles.pressed,
          ]}
          onPress={handleResetTasks}
        >
          <View style={styles.themeLeft}>
            <Ionicons
              name="refresh-circle-outline"
              size={25}
              color="#EF4444"
            />

            <View>
              <Text style={styles.resetTitle}>
                Reset Tasks
              </Text>

              <Text
                style={[
                  styles.themeSubtitle,
                  { color: colors.muted },
                ]}
              >
                Restore the original sample tasks
              </Text>
            </View>
          </View>

          <Ionicons
            name="chevron-forward"
            size={22}
            color={colors.muted}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    alignItems: "center",
    padding: 30,
  },

  iconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 15,
    marginTop: 8,
    marginBottom: 30,
  },

  card: {
    width: "100%",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
  },

  label: {
    fontSize: 13,
    marginBottom: 6,
  },

  value: {
    fontSize: 20,
    fontWeight: "bold",
  },

  themeButton: {
    width: "100%",
    marginTop: 15,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  themeLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  themeTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 14,
  },

  themeSubtitle: {
    fontSize: 13,
    marginLeft: 14,
    marginTop: 3,
  },

  resetButton: {
    width: "100%",
    marginTop: 15,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  resetTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#EF4444",
    marginLeft: 14,
  },

  pressed: {
    opacity: 0.7,
  },
});
