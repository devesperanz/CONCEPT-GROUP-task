import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { ReactNode } from "react";

interface LanguageOptionProps {
  name: string;
  flag: ReactNode;
  isSelected: boolean;
  onPress: () => void;
}

export function LanguageOption({
  name,
  flag,
  isSelected,
  onPress,
}: LanguageOptionProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`flex-row items-center p-4 rounded-xl mb-3 border ${
        isSelected
          ? "bg-[#E8F5E9] border-[#1B4D3E]"
          : "bg-white border-[#E5E7EB]"
      }`}
    >
      <View style={{ marginRight: 16 }}>{flag}</View>
      <Text className="flex-1 text-base text-[#1A1A1A] font-medium">
        {name}
      </Text>
      {isSelected && (
        <View className="w-6 h-6 rounded-full bg-[#1B4D3E] items-center justify-center">
          <Ionicons name="checkmark" size={16} color="#FFFFFF" />
        </View>
      )}
    </Pressable>
  );
}
