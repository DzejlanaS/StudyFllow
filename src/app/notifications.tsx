import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../hooks/useTheme";

export default function NotificationsScreen() {
  const { colors } = useTheme();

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
            name="notifications"
            size={42}
            color="#FFFFFF"
          />
        </View>

        <Text style={[styles.title, { color: colors.text }]}>
          Notifications
        </Text>

        <Text style={[styles.subtitle, { color: colors.muted }]}>
          Stay updated with your study activities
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
          <Ionicons
            name="checkmark-circle"
            size={28}
            color={colors.primary}
          />

          <View style={styles.textContainer}>
            <Text
              style={[
                styles.cardTitle,
                { color: colors.text },
              ]}
            >
              You're all caught up!
            </Text>

            <Text
              style={[
                styles.cardText,
                { color: colors.muted },
              ]}
            >
              No new notifications at the moment.
            </Text>
          </View>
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
    padding: 30,
  },

  iconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 15,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 30,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
  },

  textContainer: {
    marginLeft: 15,
    flex: 1,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },

  cardText: {
    fontSize: 14,
  },
});