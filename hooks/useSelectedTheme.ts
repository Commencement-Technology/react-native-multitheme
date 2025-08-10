import { Theme as AppThemeType } from "@/providers/theme-provider";
import { ColorScheme, useThemeStore } from "@/store/useThemeStore";
import * as SecureStore from "expo-secure-store";
import { useColorScheme } from "nativewind";
import { useCallback, useEffect } from "react";
import { Platform } from "react-native";

const SELECTED_THEME_KEY = "appSelectedTheme";
const SELECTED_SCHEME_KEY = "appColorScheme";

function isAppThemeType(value: string | null): value is AppThemeType {
  if (!value) return false;
  return ["default", "ember", "abyssal", "moss", "crimson", "golden"].includes(
    value
  );
}

function isColorScheme(value: string | null): value is ColorScheme {
  if (!value) return false;
  return value === "light" || value === "dark";
}

export const useSelectedTheme = () => {
  const { setColorScheme: setNativeWindScheme } = useColorScheme();

  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);
  const colorScheme = useThemeStore((s) => s.colorScheme);
  const setColorScheme = useThemeStore((s) => s.setColorScheme);

  // to load saved settings on app start
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const storedTheme =
          Platform.OS === "web"
            ? localStorage.getItem(SELECTED_THEME_KEY)
            : await SecureStore.getItemAsync(SELECTED_THEME_KEY);
        if (isAppThemeType(storedTheme)) {
          setTheme(storedTheme);
        }

        const storedScheme =
          Platform.OS === "web"
            ? localStorage.getItem(SELECTED_SCHEME_KEY)
            : await SecureStore.getItemAsync(SELECTED_SCHEME_KEY);
        if (isColorScheme(storedScheme)) {
          setColorScheme(storedScheme);
          setNativeWindScheme(storedScheme);
        } else {
          setNativeWindScheme("light"); // Default
        }
      } catch (error) {
        console.error("Error loading appearance settings:", error);
      }
    };
    loadSettings();
  }, [setColorScheme, setNativeWindScheme, setTheme]);

  const saveItem = async (key: string, value: string) => {
    if (Platform.OS === "web") {
      localStorage.setItem(key, value);
    } else {
      await SecureStore.setItemAsync(key, value);
    }
  };

  const setSelectedTheme = useCallback(
    async (newTheme: AppThemeType) => {
      try {
        await saveItem(SELECTED_THEME_KEY, newTheme);
        setTheme(newTheme);
      } catch (error) {
        console.error("Failed to save theme to storage:", error);
      }
    },
    [setTheme]
  );

  const setSelectedScheme = useCallback(
    async (newScheme: ColorScheme) => {
      try {
        await saveItem(SELECTED_SCHEME_KEY, newScheme);
        setColorScheme(newScheme);
        setNativeWindScheme(newScheme);
      } catch (error) {
        console.error("Failed to save color scheme:", error);
      }
    },
    [setColorScheme, setNativeWindScheme]
  );

  return {
    selectedTheme: theme,
    setSelectedTheme,
    colorScheme,
    setSelectedScheme,
    isDarkMode: colorScheme === "dark",
  };
};

/*
If needed to set NativeWind’s scheme VERY early (before React renders),
do NOT use the hook outside React. Instead:

import { setColorScheme as setNativeWindScheme } from 'nativewind';

export async function loadSelectedThemeEarly() {
  const storedScheme =
    Platform.OS === 'web'
      ? localStorage.getItem(SELECTED_SCHEME_KEY)
      : await SecureStore.getItemAsync(SELECTED_SCHEME_KEY);
  if (storedScheme === 'light' || storedScheme === 'dark') {
    setNativeWindScheme(storedScheme);
  } else {
    setNativeWindScheme('light');
  }
}

Then call loadSelectedThemeEarly() in the root _layout file before rendering.
*/
