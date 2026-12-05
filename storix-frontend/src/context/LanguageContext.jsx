
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";
import AsyncStorage from "@react-native-async-storage/async-storage";

import en from "../locales/en";
import hi from "../locales/hi";
import ta from "../locales/ta";

const LanguageContext = createContext(null);

const LANGUAGE_STORAGE_KEY = "storix-language";

const translations = {
  en,
  hi,
  ta,
};

async function getSavedLanguage() {
  if (Platform.OS === "web") {
    return await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
  }

  return await SecureStore.getItemAsync(LANGUAGE_STORAGE_KEY);
}

async function saveLanguage(value) {
  if (Platform.OS === "web") {
    await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, value);
    return;
  }

  await SecureStore.setItemAsync(LANGUAGE_STORAGE_KEY, value);
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState("en");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadLanguage() {
      try {
        const savedLanguage = await getSavedLanguage();

        if (
          mounted &&
          Object.prototype.hasOwnProperty.call(
            translations,
            savedLanguage
          )
        ) {
          setLanguageState(savedLanguage);
        }
      } catch (error) {
        console.warn("Could not load saved language:", error);
      } finally {
        if (mounted) {
          setIsReady(true);
        }
      }
    }

    loadLanguage();

    return () => {
      mounted = false;
    };
  }, []);

  const setLanguage = useCallback(async (value) => {
    if (!Object.prototype.hasOwnProperty.call(translations, value)) {
      return;
    }

    setLanguageState(value);

    try {
      await saveLanguage(value);
    } catch (error) {
      console.warn("Could not save language:", error);
    }
  }, []);

  const strings = translations[language];

  const contextValue = useMemo(
    () => ({
      language,
      strings,
      translations,
      isReady,
      setLanguage,
      availableLanguages: [
        { code: "en", label: "English" },
        { code: "hi", label: "हिन्दी" },
        { code: "ta", label: "தமிழ்" },
      ],
    }),
    [language, strings, isReady, setLanguage]
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}
