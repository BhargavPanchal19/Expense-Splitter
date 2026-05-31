import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Platform, StyleSheet, Text, TextInput } from "react-native";

import { ErrorBoundary } from "@/components/ErrorBoundary";
import { AuthProvider } from "@/context/AuthContext";
import { DataProvider } from "@/context/DataContext";
import { ThemeProvider } from "@/context/ThemeContext";

// Force global default typography to Inter across the entire React Native environment
if ((Text as any).defaultProps) {
  (Text as any).defaultProps.style = { fontFamily: "Inter_400Regular", ...((Text as any).defaultProps.style || {}) };
} else {
  (Text as any).defaultProps = { style: { fontFamily: "Inter_400Regular" } };
}

if ((TextInput as any).defaultProps) {
  (TextInput as any).defaultProps.style = { fontFamily: "Inter_400Regular", ...((TextInput as any).defaultProps.style || {}) };
} else {
  (TextInput as any).defaultProps = { style: { fontFamily: "Inter_400Regular" } };
}

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

const webStackOptions =
  Platform.OS === "web"
    ? ({
        animation: "fade" as const,
        freezeOnBlur: false,
      } as const)
    : ({} as const);

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerBackTitle: "Back", ...webStackOptions }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen
        name="friends/[id]"
        options={{
          title: "Friend",
          headerStyle: { backgroundColor: "#FFFFFF" },
          headerTitleStyle: { fontFamily: "Inter_700Bold", fontSize: 18 },
          headerShadowVisible: false,
        }}
      />
      <Stack.Screen
        name="friends/scan"
        options={{
          headerShown: false,
          presentation: Platform.OS === "web" ? "card" : "fullScreenModal",
          animation: Platform.OS === "web" ? "fade" : "slide_from_bottom",
        }}
      />
      <Stack.Screen
        name="expenses/add"
        options={{
          headerShown: false,
          presentation: Platform.OS === "web" ? "card" : "modal",
          animation: Platform.OS === "web" ? "fade" : "default",
        }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <AuthProvider>
              <DataProvider>
                <GestureHandlerRootView style={styles.root}>
                  <KeyboardProvider>
                    <RootLayoutNav />
                  </KeyboardProvider>
                </GestureHandlerRootView>
              </DataProvider>
            </AuthProvider>
          </ThemeProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#ffffff" },
});
