
import { Stack } from "expo-router";
import { useEffect } from "react";

import { ThemeProvider } from "../context/ThemeContext";
import { useTaskStore } from "../store/taskStore";

export default function RootLayout() {
  const load = useTaskStore((state) => state.load);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <ThemeProvider>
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
    </ThemeProvider>
  );
}
