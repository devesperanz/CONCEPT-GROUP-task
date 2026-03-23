// app/(main)/buy-tickets/index.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ticketTypes = [
  { id: 1, name: "Single Ride", icon: "ticket-outline" },
  { id: 2, name: "Token", icon: "circle-outline" },
  { id: 3, name: "10 Rides", icon: "ticket-outline" },
  { id: 4, name: "1 Day Pass", icon: "calendar-today" },
  { id: 5, name: "3 Day Pass", icon: "calendar-range" },
  { id: 6, name: "Monthly Pass", icon: "calendar-month" },
];

export default function BuyTicketsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleSelectType = (type: (typeof ticketTypes)[0]) => {
    router.push({
      pathname: "/(main)/buy-tickets/select-tickets",
      params: { type: type.name },
    });
  };

  return (
    <View
      className="flex-1 bg-white"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <StatusBar style="dark" />

      <View className="px-5 pt-4">
        {/* Back Button */}
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center self-start py-2 px-4 bg-gray-100 rounded-full mb-6"
        >
          <Text className="text-[#121212] mr-1">←</Text>
          <Text className="text-[#121212] font-medium">Back</Text>
        </Pressable>

        {/* Header */}
        <Text className="text-2xl font-bold text-[#121212] mb-6">
          Select Your Ticket Type
        </Text>
      </View>

      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
        {ticketTypes.map((type) => (
          <Pressable
            key={type.id}
            onPress={() => handleSelectType(type)}
            className="flex-row items-center py-4 border-b border-gray-100"
          >
            <View className="w-10 h-10 rounded-full bg-green-50 items-center justify-center mr-4">
              <MaterialCommunityIcons
                name={type.icon as any}
                size={22}
                color="#40843C"
              />
            </View>
            <Text className="flex-1 font-medium text-[#121212] text-lg">
              {type.name}
            </Text>
            <Text className="text-[#121212]">→</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
