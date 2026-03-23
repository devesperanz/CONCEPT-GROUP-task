// app/(main)/profile.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Image, Modal, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const profileOptions = [
    {
      id: 1,
      icon: (
        <MaterialCommunityIcons
          name="credit-card-outline"
          size={22}
          color="#40843C"
        />
      ),
      label: "Saved cards",
      subtitle: "Manage saved debit/credit cards",
      route: "/(main)/saved-cards",
      showArrow: true,
    },
    {
      id: 2,
      icon: (
        <MaterialCommunityIcons name="translate" size={22} color="#40843C" />
      ),
      label: "Change language",
      subtitle: "Current selection- English",
      route: "/(main)/change-language",
      showArrow: true,
    },
    {
      id: 3,
      icon: (
        <MaterialCommunityIcons
          name="form-textbox-password"
          size={22}
          color="#40843C"
        />
      ),
      label: "Change password",
      subtitle: "Change your account password",
      route: "/(main)/change-password",
      showArrow: true,
    },
    {
      id: 4,
      icon: <MaterialCommunityIcons name="logout" size={22} color="#40843C" />,
      label: "Logout",
      subtitle: "Log out now, log in back anytime.",
      action: "logout",
      showArrow: true,
    },
    {
      id: 5,
      icon: (
        <MaterialCommunityIcons
          name="delete-outline"
          size={22}
          color="#40843C"
        />
      ),
      label: "Delete account",
      subtitle: "Permanently delete your account",
      action: "delete",
      showArrow: true,
    },
  ];

  const handleOptionPress = (option: (typeof profileOptions)[0]) => {
    if (option.action === "logout") {
      setLogoutModalVisible(true);
    } else if (option.action === "delete") {
      setDeleteModalVisible(true);
    } else if (option.route) {
      router.push(option.route as any);
    }
  };

  const handleLogout = () => {
    setLogoutModalVisible(false);
    // Handle logout logic
    router.replace("/(auth)/login");
  };

  const handleDeleteAccount = () => {
    setDeleteModalVisible(false);
    // Handle delete account logic
    router.replace("/(auth)/register");
  };

  return (
    <View
      className="flex-1 bg-white"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <StatusBar style="dark" />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-5 pt-4">
          {/* Back Button */}
          <Pressable
            onPress={() => router.back()}
            className="flex-row items-center self-start py-2 px-4 bg-gray-100 rounded-full mb-6"
          >
            <Text className="text-[#121212] mr-1">←</Text>
            <Text className="text-[#121212] font-medium">Home</Text>
          </Pressable>

          {/* Title */}
          <Text className="text-2xl font-bold text-[#121212] mb-6">
            User Profile
          </Text>

          {/* Email Section */}
          <View className="flex-row items-center mb-6 pb-4 border-b border-gray-100">
            <View className="w-12 h-12 rounded-full bg-green-700 items-center justify-center mr-4">
              <MaterialCommunityIcons name="account" size={28} color="white" />
            </View>
            <View>
              <Text className="font-medium text-[#121212]">Email address</Text>
              <Text className="text-[#4D4D4D] text-sm mt-0.5">
                address@gmail.com
              </Text>
            </View>
          </View>

          {/* Profile Options */}
          {profileOptions.map((option) => (
            <Pressable
              key={option.id}
              onPress={() => handleOptionPress(option)}
              className="flex-row items-center py-4 border-b border-gray-100"
            >
              <View className="w-10 h-10 rounded-full bg-green-50 items-center justify-center mr-4">
                {option.icon}
              </View>
              <View className="flex-1">
                <Text className="font-medium text-[#121212]">
                  {option.label}
                </Text>
                <Text className="text-[#4D4D4D] text-sm mt-0.5">
                  {option.subtitle}
                </Text>
              </View>
              {option.showArrow && (
                <Text className="text-[#121212] text-lg">→</Text>
              )}
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {/* Logout Modal */}
      <Modal
        visible={logoutModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setLogoutModalVisible(false)}
      >
        <View className="flex-1 bg-black/50">
          <Pressable
            className="flex-1"
            onPress={() => setLogoutModalVisible(false)}
          />

          <View
            className="bg-white rounded-t-3xl p-6"
            style={{ paddingBottom: insets.bottom + 20 }}
          >
            {/* Illustration */}
            <View className="items-center mb-4">
              <Image
                source={require("../../../assets/images/017.png")}
                className="w-32 h-32"
                resizeMode="contain"
              />
            </View>

            <Text className="text-xl font-bold text-[#121212] text-center mb-2">
              Are you logging out?
            </Text>
            <Text className="text-[#4D4D4D] text-center mb-6">
              If yes, you will be logged out and you can login back anytime.
              We&lsquo;d be looking forward to having you back!
            </Text>

            {/* Buttons */}
            <View className="flex-row gap-3">
              <Pressable
                onPress={() => setLogoutModalVisible(false)}
                className="flex-1 py-4 rounded-full border border-gray-200"
              >
                <Text className="text-[#121212] font-semibold text-center">
                  No, go back
                </Text>
              </Pressable>
              <Pressable
                onPress={handleLogout}
                className="flex-1 py-4 rounded-full bg-[#40843C]"
              >
                <Text className="text-white font-semibold text-center">
                  Yes, log me out
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* Delete Account Modal */}
      <Modal
        visible={deleteModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View className="flex-1 bg-black/50">
          <Pressable
            className="flex-1"
            onPress={() => setDeleteModalVisible(false)}
          />

          <View
            className="bg-white rounded-t-3xl p-6"
            style={{ paddingBottom: insets.bottom + 20 }}
          >
            {/* Illustration */}
            <View className="items-center mb-4">
              <Image
                source={require("../../../assets/images/003.png")}
                className="w-32 h-32"
                resizeMode="contain"
              />
            </View>

            <Text className="text-xl font-bold text-[#121212] text-center mb-2">
              Are you deleting your account?
            </Text>
            <Text className="text-[#4D4D4D] text-center mb-6">
              You&apos;re about to delete your account, this means all your
              account data (tickets, etc) will be permanently lost. If you tap
              yes, you won&apos;t be able to retrieve this data. Tap cancel to
              safely return to profile.
            </Text>

            {/* Buttons */}
            <View className="flex-row gap-3">
              <Pressable
                onPress={handleDeleteAccount}
                className="flex-1 py-4 rounded-full border border-gray-200"
              >
                <Text className="text-[#40843C] font-semibold text-center">
                  Yes, delete account
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setDeleteModalVisible(false)}
                className="flex-1 py-4 rounded-full bg-[#40843C]"
              >
                <Text className="text-white font-semibold text-center">
                  Cancel, go back
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
