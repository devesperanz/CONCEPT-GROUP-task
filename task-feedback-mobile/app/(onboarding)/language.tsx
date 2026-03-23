import { Text } from "@/components/ui/Text";
import { useLanguage } from "@/lib/LanguageContext";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FranceFlag } from "../../components/ui/flags/FranceFlag";
import { UKFlag } from "../../components/ui/flags/UKFlag";

const languages = [
  {
    id: "en",
    name: "English",
    flag: <UKFlag width={40} height={40} />,
  },
  {
    id: "fr",
    name: "Français",
    flag: <FranceFlag width={40} height={40} />,
  },
];

export default function LanguageScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { language, setLanguage } = useLanguage();
  const [selectedLanguage, setSelectedLanguage] = useState(language);

  return (
    <View
      className="flex-1 bg-[#F9F9F9]"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <StatusBar style="dark" />

      <View className="flex-1 px-6 pt-8">
        {/* Header */}
        <Text className="text-2xl font-bold text-[#121212] mb-2">
          Select your language
        </Text>
        <Text className="text-base text-[#4D4D4D] mb-8">
          This helps us display the app in your preferred language.
        </Text>
        {/* Language Options */}
        <View className="gap-3">
          {languages.map((lang) => {
            const isSelected = selectedLanguage === lang.id;
            return (
              <Pressable
                key={lang.id}
                onPress={async () => {
                  setSelectedLanguage(lang.id);
                  await setLanguage(lang.id);
                }}
                className={`flex-row items-center p-4 rounded-full  ${
                  isSelected
                    ? "bg-green-50 border-[#40843C] border"
                    : "bg-white border-[#ffffff] border"
                }`}
              >
                <View className="w-10 h-10">{lang.flag}</View>
                <Text
                  className={`ml-4 text-lg font-semibold ${
                    isSelected ? "text-[#121212]" : "text-[#121212]"
                  }`}
                >
                  {lang.name}
                </Text>

                {/* Checkmark for selected */}
                {isSelected && (
                  <View className="ml-auto w-6 h-6 rounded-full bg-green-600 items-center justify-center">
                    <Text className="text-white text-sm font-bold">✓</Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Continue Button */}
      <View className="px-6 pb-4">
        <Pressable
          onPress={() => router.push("/(onboarding)/intro")}
          className="bg-green-800 py-4 rounded-full flex-row items-center justify-center active:bg-green-900"
        >
          <Text className="text-white text-lg font-semibold mr-2">
            Continue
          </Text>
          <Text className="text-white text-lg">→</Text>
        </Pressable>
      </View>
    </View>
  );
}
