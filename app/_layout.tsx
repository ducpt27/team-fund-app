/* eslint-disable react-hooks/exhaustive-deps */
import { QueryProvider } from "@/common/queryClient";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { useColorScheme } from "@/hooks/useColorScheme";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import {
  Stack,
  usePathname,
  useRootNavigationState,
  useRouter,
  useSegments,
} from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import "react-native-reanimated";
import Toast from "react-native-toast-message";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { accessToken, isBootstrapping } = useAuth();
  const segments = useSegments();
  const pathname = usePathname();
  const navState = useRootNavigationState();
  const router = useRouter();

  useEffect(() => {
    if (isBootstrapping) return;
    // Chờ navigation container sẵn sàng (tránh segments rỗng/undefined)
    if (!navState?.key) return;

    const inAuthGroup = segments[0] === "(auth)";

    if (!accessToken && !inAuthGroup) {
      // Tránh replace chính route hiện tại
      if (pathname !== "/(auth)/login") {
        router.replace("/(auth)/login");
      }
      return;
    }

    if (accessToken && inAuthGroup) {
      if (pathname !== "/(tabs)/overview") {
        router.replace("/(tabs)/overview");
      }
      return;
    }
  }, [
    isBootstrapping,
    navState?.key,
    accessToken,
    pathname,
    segments.join("/"),
  ]);

  if (isBootstrapping || !navState?.key) {
    return null; // có thể trả Splash/Loading ở đây
  }

  return <>{children}</>;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <QueryProvider>
        <AuthProvider>
          <AuthGate>
            <Stack initialRouteName="(auth)/login">
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen
                name="(auth)/login"
                options={{ headerShown: false }}
              />
              <Stack.Screen
                name="(auth)/register"
                options={{ headerShown: false }}
              />
              <Stack.Screen name="+not-found" />
            </Stack>
          </AuthGate>
        </AuthProvider>
        <StatusBar style="auto" />
        <Toast />
      </QueryProvider>
    </ThemeProvider>
  );
}
