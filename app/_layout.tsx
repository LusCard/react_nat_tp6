import { ThemeProvider } from "@react-navigation/native";
import "../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "react-native";
import { NAV_THEME } from "@/lib/theme";
import { PortalHost } from "@rn-primitives/portal";
import { JSX } from "react";

export default function Layout(): JSX.Element {
  const colorScheme = useColorScheme() === "dark" ? "dark" : "light";
  return (
    <ThemeProvider value={NAV_THEME[colorScheme]}>
      <StatusBar style={colorScheme === "dark" ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ title: "load" }} />
        <Stack.Screen name="SignInScreen" options={{ title: "Sign In" }} />
        <Stack.Screen name="SignUpScreen" options={{ title: "Sign Up" }} />
      </Stack>
      <PortalHost />
    </ThemeProvider>
  );
}
