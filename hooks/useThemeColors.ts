import { useThemeStore } from "@/store/useThemeStore";
import { themes } from "@/utils/colors";

export function useThemeColors() {
  const currentThemeKey = useThemeStore((state) => state.theme);
  const colorScheme = useThemeStore((state) => state.colorScheme);
  return themes[currentThemeKey][colorScheme];
}
