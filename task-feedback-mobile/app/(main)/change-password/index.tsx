// app/(main)/change-password.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ChangePasswordScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSavePassword = () => {
    // Handle password change logic
    console.log("Saving password:", {
      oldPassword,
      newPassword,
      confirmPassword,
    });
    router.back();
  };

  return (
    <View
      className="flex-1 bg-white"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <StatusBar style="dark" />

      <View className="flex-1 px-5 pt-4">
        {/* Back Button */}
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center self-start py-2 px-4 bg-gray-100 rounded-full mb-6"
        >
          <Text className="text-[#121212] mr-1">←</Text>
          <Text className="text-[#121212] font-medium">Back</Text>
        </Pressable>

        {/* Header */}
        <Text className="text-2xl font-bold text-[#121212] mb-2">
          Change Password
        </Text>
        <Text className="text-[#4D4D4D] mb-8">
          You&apos;re about to change your account password for this app
        </Text>

        {/* Old Password Input */}
        <View className="mb-6">
          <Text className="text-[#121212] font-medium mb-2">Old password</Text>
          <View className="flex-row items-center border border-gray-200 rounded-full px-4 py-3">
            <TextInput
              className="flex-1 text-[#121212]"
              placeholder="Type your old password here"
              placeholderTextColor="#9CA3AF"
              value={oldPassword}
              onChangeText={setOldPassword}
              secureTextEntry={!showOldPassword}
            />
            <Pressable onPress={() => setShowOldPassword(!showOldPassword)}>
              <MaterialCommunityIcons
                name={showOldPassword ? "eye-outline" : "eye-off-outline"}
                size={20}
                color="#9CA3AF"
              />
            </Pressable>
          </View>
        </View>

        {/* New Password Input */}
        <View className="mb-6">
          <Text className="text-[#121212] font-medium mb-2">
            Set new password
          </Text>
          <View className="flex-row items-center border border-gray-200 rounded-full px-4 py-3">
            <TextInput
              className="flex-1 text-[#121212]"
              placeholder="Type a new password here"
              placeholderTextColor="#9CA3AF"
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry={!showNewPassword}
            />
            <Pressable onPress={() => setShowNewPassword(!showNewPassword)}>
              <MaterialCommunityIcons
                name={showNewPassword ? "eye-outline" : "eye-off-outline"}
                size={20}
                color="#9CA3AF"
              />
            </Pressable>
          </View>
        </View>

        {/* Confirm Password Input */}
        <View className="mb-6">
          <Text className="text-[#121212] font-medium mb-2">
            Re-type new password
          </Text>
          <View className="flex-row items-center border border-gray-200 rounded-full px-4 py-3">
            <TextInput
              className="flex-1 text-[#121212]"
              placeholder="Re-type the new password here"
              placeholderTextColor="#9CA3AF"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
            />
            <Pressable
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <MaterialCommunityIcons
                name={showConfirmPassword ? "eye-outline" : "eye-off-outline"}
                size={20}
                color="#9CA3AF"
              />
            </Pressable>
          </View>
        </View>
      </View>

      {/* Save Button */}
      <View className="px-5 pb-4">
        <Pressable
          onPress={handleSavePassword}
          className="bg-green-700 py-4 rounded-full items-center active:bg-green-800"
        >
          <Text className="text-white text-lg font-semibold">
            Save new password
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
