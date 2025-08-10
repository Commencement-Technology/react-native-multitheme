import { useThemeStore } from "@/store/useThemeStore";
import { themes as appThemes } from "@/utils/colors";
import type { Theme as NativeTheme } from "@react-navigation/native";
import { ThemeProvider as NativeThemeProvider } from "@react-navigation/native";
import { vars } from "nativewind";
import React from "react";
import { View } from "react-native";

export type Theme = keyof typeof appThemes;

export function ThemeProvider({
  children,
  nativeTheme,
}: {
  children: React.ReactNode;
  nativeTheme?: NativeTheme;
}) {
  const currentTheme = useThemeStore((state) => state.theme);
  const colorScheme = useThemeStore((state) => state.colorScheme);

  const themeVars = vars(appThemes[currentTheme][colorScheme]);

  return (
    <NativeThemeProvider value={nativeTheme}>
      <View style={themeVars} className="flex-1">
        {children}
      </View>
    </NativeThemeProvider>
  );
}
