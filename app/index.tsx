import ThemeModeToggle from "@/components/ThemeModeToggle";
import ThemeSelector from "@/components/ThemeSelector";
import { useSelectedTheme } from "@/hooks/useSelectedTheme";
import { useThemeColors } from "@/hooks/useThemeColors";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const { colorScheme } = useSelectedTheme();
  const themeColor = useThemeColors();

  return (
    <SafeAreaView className="flex-1 p-6 bg-static-white">
      <View className="gap-y-[12px]">
        <Text className="text-2xl font-bold text-text-void">
          Personalize Your Experience
        </Text>
        <Text className="text-text-standard">
          Customize your app's theme and mode for a more personalized
          experience.
        </Text>
      </View>

      <View className="mt-[32px] gap-y-[28px]">
        <View>
          <Text className="text-lg text-text-rich font-semibold">
            Change App Theme
          </Text>
          <ThemeSelector />
        </View>
        <View className="gap-y-[12px]">
          <Text className="text-lg text-text-rich font-semibold">
            Change App Mode
          </Text>
          <ThemeModeToggle />
        </View>
      </View>

      {/* You can also use the colors directly in the styles */}
      {/* <View>
        <Text>Selected Theme: {colorScheme}</Text>

        <View
          style={{
            backgroundColor: themeColor["brand-primary-abyss"],
            marginTop: 20,
          }}
        >
          <Text style={{ color: themeColor["static-white"] }}>Hello!</Text>
        </View>
      </View> */}
    </SafeAreaView>
  );
}
