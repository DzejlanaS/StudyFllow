import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { mockTasks } from "../data/tasks";
import { useTheme } from "../hooks/useTheme";

export default function TodayScreen() {
  const { colors } = useTheme();

  const todayTasks = mockTasks.filter(
    (task) => !task.completed
  );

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
            name="calendar"
            size={42}
            color="#FFFFFF"
          />
        </View>

        <Text style={[styles.title, { color: colors.text }]}>
          Today's Tasks
        </Text>

        <Text style={[styles.subtitle, { color: colors.muted }]}>
          Keep track of what you need to accomplish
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
              styles.number,
              { color: colors.primary },
            ]}
          >
            {todayTasks.length}
          </Text>

          <Text
            style={[
              styles.label,
              { color: colors.text },
            ]}
          >
            Pending tasks
          </Text>
        </View>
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
    textAlign: "center",
    marginTop: 8,
    marginBottom: 30,
  },

  card: {
    width: "100%",
    alignItems: "center",
    padding: 25,
    borderRadius: 16,
    borderWidth: 1,
  },

  number: {
    fontSize: 40,
    fontWeight: "bold",
  },

  label: {
    fontSize: 16,
    marginTop: 5,
  },
});