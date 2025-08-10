import { useSelectedTheme } from "@/hooks/useSelectedTheme";
import { useThemeConfig } from "@/hooks/useThemeConfig";
import { ThemeProvider } from "@/providers/theme-provider";
import { Stack } from "expo-router";
import "../global.css";

export default function RootLayout() {
  // triggering the useEffect to load the persisted theme ASAP
  useSelectedTheme();
  const nativeTheme = useThemeConfig();

  return (
    <ThemeProvider nativeTheme={nativeTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </ThemeProvider>
  );
}
