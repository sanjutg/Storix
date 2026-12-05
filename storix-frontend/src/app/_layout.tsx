
import React, { useEffect } from "react";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

import {
  ThemeProvider,
  useTheme,
} from "../context/ThemeContext";

import {
  LanguageProvider,
  useLanguage,
} from "../context/LanguageContext";

SplashScreen.preventAutoHideAsync().catch(() => {});

function AppNavigator() {
  const { isReady: themeReady } = useTheme();
  const { isReady: languageReady } = useLanguage();

  const isReady = themeReady && languageReady;

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade",
      }}
    />
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppNavigator />
      </LanguageProvider>
    </ThemeProvider>
  );
}
