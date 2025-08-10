import { useSelectedTheme } from "@/hooks/useSelectedTheme";
import { useThemeColors } from "@/hooks/useThemeColors";
import { Theme as AppTheme } from "@/providers/theme-provider";
import { cn } from "@/utils/cn";
import { themes } from "@/utils/themes";
import React, { useCallback } from "react";
import { TouchableOpacity, View } from "react-native";

interface ThemeSelectorProps {
  onThemeSelect?: (theme: AppTheme) => void;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ onThemeSelect }) => {
  const { selectedTheme, setSelectedTheme } = useSelectedTheme();
  const themeColor = useThemeColors();

  const handleThemePress = useCallback(
    async (themeName: AppTheme) => {
      await setSelectedTheme(themeName);
      onThemeSelect?.(themeName);
    },
    [setSelectedTheme, onThemeSelect]
  );

  return (
    <View className="mt-4 flex-row flex-wrap gap-4 justify-start">
      {themes.map((theme) => (
        <TouchableOpacity
          key={theme.name}
          onPress={() => handleThemePress(theme.name)}
          className="rounded-full"
          style={{
            borderWidth: selectedTheme === theme.name ? 1 : 0,
            borderColor:
              selectedTheme === theme.name
                ? themeColor["brand-primary-base"]
                : "transparent",
            padding: selectedTheme === theme.name ? 3 : 0,
          }}
          accessibilityRole="button"
          accessibilityLabel={`Select ${theme.label} theme`}
          accessibilityState={{ selected: selectedTheme === theme.name }}
        >
          <View
            className={cn(
              "rounded-full",
              theme.colorClass,
              selectedTheme === theme.name ? "h-6 w-6" : "h-8 w-8"
            )}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default ThemeSelector;
