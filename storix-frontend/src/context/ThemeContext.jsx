
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { Platform, useColorScheme } from "react-native";
import * as SecureStore from "expo-secure-store";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { lightColors, darkColors } from "../constants";

const ThemeContext = createContext(null);

const THEME_STORAGE_KEY = "storix-theme";

async function getSavedTheme() {
  if (Platform.OS === "web") {
    return await AsyncStorage.getItem(THEME_STORAGE_KEY);
  }

  return await SecureStore.getItemAsync(THEME_STORAGE_KEY);
}

async function saveTheme(value) {
  if (Platform.OS === "web") {
    await AsyncStorage.setItem(THEME_STORAGE_KEY, value);
    return;
  }

  await SecureStore.setItemAsync(THEME_STORAGE_KEY, value);
}

export function ThemeProvider({ children }) {
  const systemTheme = useColorScheme();

  const [theme, setThemeState] = useState(
    systemTheme === "dark" ? "dark" : "light"
  );

  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadTheme() {
      try {
        const savedTheme = await getSavedTheme();

        if (
          mounted &&
          (savedTheme === "light" || savedTheme === "dark")
        ) {
          setThemeState(savedTheme);
        }
      } catch (error) {
        console.warn("Could not load saved theme:", error);
      } finally {
        if (mounted) {
          setIsReady(true);
        }
      }
    }

    loadTheme();

    return () => {
      mounted = false;
    };
  }, []);

  const setTheme = useCallback(async (value) => {
    if (value !== "light" && value !== "dark") return;

    setThemeState(value);

    try {
      await saveTheme(value);
    } catch (error) {
      console.warn("Could not save theme:", error);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  const colors = theme === "dark" ? darkColors : lightColors;

  const contextValue = useMemo(
    () => ({
      theme,
      colors,
      isDark: theme === "dark",
      isReady,
      setTheme,
      toggleTheme,
    }),
    [theme, colors, isReady, setTheme, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
