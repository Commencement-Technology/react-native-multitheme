import { Theme } from "@/providers/theme-provider";
import { create } from "zustand";

export type ColorScheme = "light" | "dark";

interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  colorScheme: ColorScheme;
  setColorScheme: (scheme: ColorScheme) => void;
}

export const useThemeStore = create<ThemeStore>()((set) => ({
  theme: "abyssal", // Default theme
  setTheme: (theme: Theme) => set({ theme }),
  colorScheme: "light", // Default to light
  setColorScheme: (scheme: ColorScheme) => set({ colorScheme: scheme }),
}));
