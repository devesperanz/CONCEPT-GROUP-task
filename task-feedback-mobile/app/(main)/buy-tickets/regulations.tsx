// app/(main)/buy-tickets/regulations.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function RegulationsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { tickets, total } = useLocalSearchParams();

  const handleAccept = () => {
    router.push({
      pathname: "/(main)/buy-tickets/payments",
      params: { tickets, total },
    });
  };

  return (
    <View
      className="flex-1 bg-white"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <StatusBar style="dark" />

      <View className="flex-1 px-5 pt-4">
        {/* Close Button */}
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center self-start py-2 px-4 bg-gray-100 rounded-full mb-6"
        >
          <MaterialCommunityIcons name="close" size={18} color="#121212" />
          <Text className="text-[#121212] font-medium ml-1">Close</Text>
        </Pressable>

        {/* Header */}
        <Text className="text-2xl font-bold text-[#121212] mb-2">
          Ticket Regulations
        </Text>
        <Text className="text-[#4D4D4D] mb-6">Please read before purchase</Text>

        {/* Regulations Content */}
        <ScrollView
          className="flex-1 bg-gray-50 rounded-2xl p-5"
          showsVerticalScrollIndicator={false}
        >
          <Text className="text-[#121212] font-semibold mb-4">
            This Mobile Ticket:
          </Text>

          <View className="gap-4">
            <View className="flex-row">
              <Text className="text-[#121212] mr-2">•</Text>
              <Text className="text-[#4D4D4D] flex-1">
                Is valid for one ride (including transfers) on Buses.
              </Text>
            </View>

            <View className="flex-row">
              <Text className="text-[#121212] mr-2">•</Text>
              <Text className="text-[#4D4D4D] flex-1">
                Is not valid for Regional Express Routes (320, 330, 370).
                Regional Express 1 Ride Ticket or Regional Express 1 Ride Top Up
                purchase is required.
              </Text>
            </View>

            <View className="flex-row">
              <Text className="text-[#121212] mr-2">•</Text>
              <Text className="text-[#4D4D4D] flex-1">
                Is refundable within 15 minutes of purchase.
              </Text>
            </View>

            <View className="flex-row">
              <Text className="text-[#121212] mr-2">•</Text>
              <Text className="text-[#4D4D4D] flex-1">
                Is subject to applicable regulations and terms of use. Visit
                _______ for more details.
              </Text>
            </View>

            <View className="flex-row">
              <Text className="text-[#121212] mr-2">•</Text>
              <Text className="text-[#4D4D4D] flex-1">
                Expires 365 days after purchase, even if not activated/used.
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Accept Button */}
      <View className="px-5 py-4">
        <Pressable
          onPress={handleAccept}
          className="bg-[#40843C] py-4 rounded-full items-center"
        >
          <Text className="text-white font-semibold text-lg">
            Accept & continue
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
