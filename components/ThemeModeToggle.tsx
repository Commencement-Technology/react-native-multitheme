import { useSelectedTheme } from "@/hooks/useSelectedTheme";
import { cn } from "@/utils/cn";
import React, { useCallback } from "react";
import { Text, TouchableOpacity, View } from "react-native";

const ThemeModeToggle = () => {
  const { colorScheme, setSelectedScheme } = useSelectedTheme();

  const handleSelectScheme = useCallback(
    (scheme: "light" | "dark") => {
      setSelectedScheme(scheme);
    },
    [setSelectedScheme]
  );

  return (
    <View className="justify-flex-start flex-row items-center gap-8">
      <TouchableOpacity
        onPress={() => handleSelectScheme("light")}
        className="flex-row items-center"
        accessibilityRole="radio"
        accessibilityLabel="Select Light Mode"
        accessibilityState={{ checked: colorScheme === "light" }}
      >
        <View
          className={cn(
            "h-6 w-6 rounded-full border-2",
            colorScheme === "light"
              ? "border-brand-primary-base"
              : "border-stroke-standard"
          )}
        >
          {colorScheme === "light" && (
            <View
              className={cn(
                "absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primary-base"
              )}
            />
          )}
        </View>
        <Text className="ml-2 text-text-void">Light</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => handleSelectScheme("dark")}
        className="flex-row items-center"
        accessibilityRole="radio"
        accessibilityLabel="Select Dark Mode"
        accessibilityState={{ checked: colorScheme === "dark" }}
      >
        <View
          className={cn(
            "h-6 w-6 rounded-full border-2",
            colorScheme === "dark"
              ? "border-brand-primary-base"
              : "border-stroke-standard"
          )}
        >
          {colorScheme === "dark" && (
            <View
              className={cn(
                "absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primary-base"
              )}
            />
          )}
        </View>
        <Text className="ml-2 text-text-void">Dark</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ThemeModeToggle;
