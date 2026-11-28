import { Stack } from "expo-router";

import { TaskProvider } from "../context/TaskContext";
import { ThemeProvider } from "../context/ThemeContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <Stack>
          <Stack.Screen
            name="(tabs)"
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="task/[id]"
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="notifications"
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="profile"
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="today"
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen
            name="new-task"
            options={{
              presentation: "modal",
              headerShown: false,
            }}
          />
        </Stack>
      </TaskProvider>
    </ThemeProvider>
  );
}