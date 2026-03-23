// app/(auth)/register.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function RegisterScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = () => {
    // Handle registration logic
    console.log("Registering:", { email, password, confirmPassword });
  };

  return (
    <View
      className="flex-1 "
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <StatusBar style="dark" />

      <View className="flex-1 px-5">
        {/* Home Button */}
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center self-start py-2 px-4 bg-gray-100 rounded-full mt-4 mb-6"
        >
          <MaterialCommunityIcons name="close" size={18} color="#121212" />
          <Text className="text-[#121212] font-medium ml-1">Home</Text>
        </Pressable>

        {/* Header */}
        <Text className="text-2xl font-bold text-[#121212]">
          Create an Account
        </Text>
        <Text className="text-[#4D4D4D] mt-2 mb-8">
          This takes only a few minutes
        </Text>

        {/* Email Input */}
        <View className="mb-6">
          <Text className="text-[#121212] font-medium mb-2">Email address</Text>
          <View className="flex-row items-center border border-gray-200 rounded-full px-4 py-3">
            <TextInput
              className="flex-1 text-[#121212]"
              placeholder="Type your email here"
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <MaterialCommunityIcons name="at" size={20} color="#9CA3AF" />
          </View>
        </View>

        {/* Password Input */}
        <View className="mb-6">
          <Text className="text-[#121212] font-medium mb-2">Password</Text>
          <View className="flex-row items-center border border-gray-200 rounded-full px-4 py-3">
            <TextInput
              className="flex-1 text-[#121212]"
              placeholder="Type a new password here"
              placeholderTextColor="#9CA3AF"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <MaterialCommunityIcons
                name={showPassword ? "eye-outline" : "eye-off-outline"}
                size={20}
                color="#9CA3AF"
              />
            </Pressable>
          </View>
        </View>

        {/* Confirm Password Input */}
        <View className="mb-6">
          <Text className="text-[#121212] font-medium mb-2">
            Re-type password
          </Text>
          <View className="flex-row items-center border border-gray-200 rounded-full px-4 py-3">
            <TextInput
              className="flex-1 text-[#121212]"
              placeholder="Re-type the password here"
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

      {/* Bottom Section */}
      <View className="px-5 pb-4">
        <Pressable
          onPress={handleRegister}
          className="bg-green-700 py-4 rounded-full items-center active:bg-green-800"
        >
          <Text className="text-white text-lg font-semibold">Join the app</Text>
        </Pressable>

        <View className="flex-row justify-center mt-4">
          <Text className="text-[#4D4D4D]">Already have an account? </Text>
          <Pressable onPress={() => router.replace("/(auth)/login")}>
            <Text className="text-green-700 font-medium">Login here</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
