import { Text } from "@/components/ui/Text";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Image, Modal, Pressable, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Mock data - replace with real data later
interface Ticket {
  name: string;
  time: string;
}

const activeTicket: Ticket | null = { name: "Adult 10 Ride", time: "1h 20m" };

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [menuVisible, setMenuVisible] = useState(false);

  const menuItems = [
    {
      id: 1,
      icon: (
        <MaterialCommunityIcons
          name="account-plus-outline"
          size={20}
          color="#121212"
        />
      ),
      label: "Create an account/ Login",
      subtitle: "Enjoy full app benefits by joining",
      route: "/(auth)/register" as string,
    },
    {
      id: 2,
      icon: (
        <MaterialCommunityIcons
          name="account-outline"
          size={20}
          color="#121212"
        />
      ),
      label: "User profile",
      subtitle: "View your account details here",
      route: "/(main)/profile" as string,
    },
  ];

  const quickActions = [
    {
      id: 1,
      icon: (
        <MaterialCommunityIcons
          name="ticket-confirmation-outline"
          size={24}
          color="#121212"
        />
      ),
      label: "Buy tickets",
      description: "Tap here to buy tickets",
      color: "bg-green-100",
      route: "/(main)/buy-tickets",
    },
    {
      id: 2,
      icon: <MaterialCommunityIcons name="bus" size={24} color="#121212" />,
      label: "View schedule",
      description: "Tap here to view bus schedules",
      color: "bg-[#E6F3FF]",
      route: "/(main)/schedule",
    },
    {
      id: 3,
      icon: <Ionicons name="wallet-outline" size={24} color="#121212" />,
      label: "Wallet",
      description: "Tap here for easy payments",
      color: "bg-[#E9DCFF]",
      route: "/(main)/wallet",
    },
    {
      id: 4,
      icon: <MaterialCommunityIcons name="history" size={24} color="#121212" />,
      label: "Ticket history",
      description: "Tap here to view past tickets",
      color: "bg-[#FFEEDC]",
      route: "/(main)/ticket-history",
    },
  ];

  return (
    <View
      className="flex-1 "
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <StatusBar style="dark" />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pt-6 pb-6">
          <View>
            <Text className="text-2xl font-semibold text-[#121212]">
              Welcome, Sara
            </Text>
            <Text className="text-[#4D4D4D] text-base mt-1">
              Plan your trips here
            </Text>
          </View>

          {/* Menu Button */}
          <Pressable
            onPress={() => setMenuVisible(true)}
            className="flex-row items-center gap-2 py-2 px-4 bg-white rounded-full"
          >
            <MaterialCommunityIcons
              name="dots-grid"
              size={20}
              color="#121212"
            />

            <Text className="text-[#121212] font-medium">Menu</Text>
          </Pressable>
        </View>

        {/* Active Ticket Section */}
        <View className="mx-5">
          {activeTicket ? (
            <View className="bg-white rounded-2xl p-3 mb-6">
              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-lg font-semibold text-[#121212]">
                  Active tickets
                </Text>
                <Pressable
                  onPress={() => router.push("/(main)/tickets")}
                  className="flex-row items-center"
                >
                  <Text className="text-[#121212] text-sm">
                    See all tickets
                  </Text>
                  <Text className="text-[#121212] font-bold ml-1">→</Text>
                </Pressable>
              </View>

              {/* Active Ticket Card */}
              <Pressable className="flex-row items-center justify-between bg-[#F2FFF2] border border-[#DEFFDC] rounded-2xl p-4 ">
                <View>
                  <Text className="font-medium text-[#121212]">
                    {activeTicket.name}
                  </Text>
                  <Text className="text-[#4D4D4D] text-sm mt-1">
                    Tap here to reveal
                  </Text>
                </View>
                <View className="bg-[#FFE1E4] px-3 py-2 rounded-full">
                  <Text className="text-[#B70012] font-semibold">
                    {activeTicket.time}
                  </Text>
                </View>
              </Pressable>
            </View>
          ) : (
            <View className="bg-white rounded-2xl p-3 mb-6">
              <Text className="text-xl font-semibold text-[#121212] mb-4">
                No active ticket
              </Text>

              {/* Empty State Illustration */}
              <View className="items-center py-4">
                <Image
                  source={require("../../assets/images/018.png")}
                  className="w-40 h-40"
                  resizeMode="contain"
                />
                <Text className="text-[#4D4D4D] text-sm text-center mt-4 px-4">
                  When you buy tickets, you&apos;d see them here for easy access
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Today's Plan Section */}
        <View className="px-5">
          <Text className="text-xl font-semibold text-[#121212] mb-4">
            Today&apos;s plan?
          </Text>

          {/* Quick Actions Grid */}
          <View className="flex-row flex-wrap justify-between">
            {quickActions.map((action) => (
              <Pressable
                key={action.id}
                onPress={() => router.push(action.route as any)}
                className="w-[48%] bg-white border border-gray-100 rounded-3xl p-4 mb-4"
              >
                <View
                  className={`w-12 h-12 rounded-full ${action.color} items-center justify-center mb-3`}
                >
                  {action.icon}
                </View>
                <Text className="font-semibold text-[#121212] mb-1">
                  {action.label}
                </Text>
                <Text className="text-[#4D4D4D] text-sm">
                  {action.description}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Menu Modal */}
      <Modal
        visible={menuVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setMenuVisible(false)}
      >
        <View className="flex-1 bg-black/50">
          <Pressable className="flex-1" onPress={() => setMenuVisible(false)} />

          <View
            className="bg-white rounded-t-3xl"
            style={{ paddingBottom: insets.bottom + 20 }}
          >
            {/* Menu Header */}
            <View className="flex-row items-center justify-between px-5 py-4 border-b border-gray-100">
              <View />
              <Pressable
                onPress={() => setMenuVisible(false)}
                className="flex-row items-center gap-2 rounded-full border border-[#EBEBEB] p-[10px]"
              >
                <MaterialCommunityIcons
                  name="close"
                  size={20}
                  color="#1f2937"
                />
                <Text className="text-[#121212] text-sm">Close menu</Text>
              </Pressable>
            </View>

            {/* Menu Items */}
            <View className="px-5 pt-4">
              {menuItems.map((item, index) => (
                <Pressable
                  key={item.id}
                  className={`flex-row items-center py-4 ${
                    index !== menuItems.length - 1
                      ? "border-b border-gray-100"
                      : ""
                  }`}
                  onPress={() => {
                    setMenuVisible(false);
                    if (item.route) {
                      router.push(item.route as any);
                    }
                  }}
                >
                  <View className="rounded-full bg-[#F2FFF2] mr-4 p-[10px]">
                    {item.icon}
                  </View>
                  <View className="flex-1">
                    <Text className="font-medium text-[#121212]">
                      {item.label}
                    </Text>
                    {item.subtitle ? (
                      <Text className="text-[#4D4D4D] text-sm mt-0.5">
                        {item.subtitle}
                      </Text>
                    ) : null}
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
