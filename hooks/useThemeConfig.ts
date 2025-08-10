import type { Theme as NavTheme } from "@react-navigation/native";
import { DarkTheme, DefaultTheme } from "@react-navigation/native";
import { useMemo } from "react";

import { useColorScheme } from "nativewind";
import { useThemeColors } from "./useThemeColors";

export function useThemeConfig() {
  const currentThemeColors = useThemeColors();
  const { colorScheme } = useColorScheme();

  const AppTheme: NavTheme = useMemo(() => {
    const base = colorScheme === "dark" ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: currentThemeColors["brand-primary-base"],
        background: currentThemeColors["surface-primary"],
        card:
          currentThemeColors["surface-secondary"] ||
          currentThemeColors["background-subtle"],
        text: currentThemeColors["text-void"],
        border: currentThemeColors["stroke-subtle"],
        notification: currentThemeColors["brand-primary-base"],
        // Add any additional color mappings as needed
      },
    };
  }, [colorScheme, currentThemeColors]);

  return AppTheme;
}
