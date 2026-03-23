// app/(main)/buy-tickets/success.tsx
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface PurchasedTicket {
  id: number;
  name: string;
  quantity: number;
}

const purchasedTickets: PurchasedTicket[] = [
  { id: 1, name: "Adult 1 Ride", quantity: 3 },
  { id: 2, name: "Youth 1 Ride", quantity: 2 },
  { id: 3, name: "Adult 1 Ride", quantity: 1 },
  { id: 4, name: "Adult 1 Ride", quantity: 1 },
];

export default function SuccessScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleViewTickets = () => {
    router.replace("/(main)/tickets");
  };

  const handleGoHome = () => {
    router.replace("/(main)");
  };

  return (
    <View
      className="flex-1 bg-white"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <StatusBar style="dark" />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-5 pt-4">
          {/* Success Header */}
          <View className="items-center mb-6">
            <View className="w-16 h-16 rounded-full bg-green-100 items-center justify-center mb-4">
              <Text className="text-3xl">✓</Text>
            </View>
            <Text className="text-2xl font-bold text-[#121212] text-center">
              Great purchase successful
            </Text>
            <Text className="text-[#4D4D4D] text-center mt-2">
              Tap on one to show to the driver
            </Text>
          </View>

          {/* Purchased Tickets */}
          <View className="bg-gray-50 rounded-2xl p-4">
            {purchasedTickets.map((ticket, index) => (
              <Pressable
                key={ticket.id}
                className={`flex-row items-center justify-between py-4 ${
                  index !== purchasedTickets.length - 1
                    ? "border-b border-gray-200"
                    : ""
                }`}
              >
                <View className="flex-1">
                  <Text className="font-medium text-[#121212]">
                    {ticket.name}
                  </Text>
                  <View className="self-start bg-green-100 rounded-full px-2 py-1 rounded mt-1">
                    <Text className="text-[#40843C] text-xs font-medium">
                      Qty: Activate to Use
                    </Text>
                  </View>
                </View>
                <Text className="text-[#121212]">→</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom Buttons */}
      <View className="px-5 py-4 gap-3">
        <Pressable
          onPress={handleViewTickets}
          className="bg-[#40843C] py-4 rounded-full items-center"
        >
          <Text className="text-white font-semibold text-lg">
            View all tickets
          </Text>
        </Pressable>
        <Pressable
          onPress={handleGoHome}
          className="border border-gray-200 py-4 rounded-full items-center"
        >
          <Text className="text-[#121212] font-semibold text-lg">
            Go to home
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
