// app/(main)/ticket-history.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface TicketHistory {
  id: number;
  name: string;
  type: string;
  price: string;
  date: string;
  isMostRecent?: boolean;
}

const ticketHistoryData: TicketHistory[] = [
  {
    id: 1,
    name: "Adult 10 Ride",
    type: "Bus",
    price: "CA$30.00",
    date: "Today, 11th Nov",
    isMostRecent: true,
  },
  {
    id: 2,
    name: "Adult 1 Ride",
    type: "Bus",
    price: "CA$3.00",
    date: "Yesterday, 10th Nov",
  },
  {
    id: 3,
    name: "Adult 1 Ride",
    type: "Bus",
    price: "CA$3.00",
    date: "Sunday, 9th Nov",
  },
];

export default function TicketHistoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [tickets] = useState<TicketHistory[]>(ticketHistoryData);

  // Group tickets by date
  const groupedTickets = tickets.reduce((acc, ticket) => {
    if (!acc[ticket.date]) {
      acc[ticket.date] = [];
    }
    acc[ticket.date].push(ticket);
    return acc;
  }, {} as Record<string, TicketHistory[]>);

  const isEmpty = tickets.length === 0;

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
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-2xl font-bold text-[#121212]">
            Ticket History
          </Text>
          {!isEmpty && (
            <Pressable className="flex-row items-center gap-2 py-2 px-4 border border-gray-200 rounded-full">
              <MaterialCommunityIcons
                name="calendar-outline"
                size={18}
                color="#4D4D4D"
              />
              <Text className="text-[#4D4D4D]">Filter dates</Text>
            </Pressable>
          )}
        </View>
      </View>

      {isEmpty ? (
        /* Empty State */
        <View className="flex-1 px-5 items-center justify-center">
          <View className="bg-orange-50 rounded-full p-8 mb-6">
            <Image
              source={require("../../../assets/images/051.png")}
              className="w-32 h-32"
              resizeMode="contain"
            />
          </View>
          <Text className="text-xl font-bold text-[#121212] mb-2">
            No past tickets yet
          </Text>
          <Text className="text-[#4D4D4D] text-center mb-8">
            You haven&apos;t bought any ticket yet. When you buy tickets, you
            can see past ones here.
          </Text>
          <Pressable
            onPress={() => router.push("/(main)/buy-tickets")}
            className="bg-[#40843C] py-4 px-12 rounded-full"
          >
            <Text className="text-white text-lg font-semibold">
              Buy tickets
            </Text>
          </Pressable>
        </View>
      ) : (
        /* Ticket List */
        <ScrollView
          className="flex-1 px-5"
          showsVerticalScrollIndicator={false}
        >
          {Object.entries(groupedTickets).map(([date, dateTickets]) => (
            <View key={date} className="mb-6">
              {/* Date Header */}
              <Text className="text-[#4D4D4D] text-sm mb-3">{date}</Text>

              {dateTickets.map((ticket) => (
                <View
                  key={ticket.id}
                  className="bg-gray-50 rounded-2xl p-4 mb-3"
                >
                  {ticket.isMostRecent && (
                    <View className="self-start bg-orange-100 px-3 py-1 rounded-full mb-2">
                      <Text className="text-orange-600 text-xs font-medium">
                        Most recent
                      </Text>
                    </View>
                  )}

                  <View className="flex-row items-start justify-between">
                    <View className="flex-1">
                      <Text className="font-semibold text-[#121212] text-lg">
                        {ticket.name}
                      </Text>
                      <Text className="text-[#4D4D4D] mt-1">{ticket.type}</Text>
                      <Pressable className="flex-row items-center mt-2">
                        <Text className="text-[#40843C] font-medium">
                          More info
                        </Text>
                        <MaterialCommunityIcons
                          name="information-outline"
                          size={16}
                          color="#40843C"
                          style={{ marginLeft: 4 }}
                        />
                      </Pressable>
                    </View>
                    <Text className="font-semibold text-[#121212]">
                      {ticket.price}
                    </Text>
                  </View>

                  {ticket.isMostRecent && (
                    <Pressable
                      onPress={() => router.push("/(main)/buy-tickets")}
                      className="bg-[#40843C] py-4 rounded-full mt-4 flex-row items-center justify-center"
                    >
                      <Text className="text-white font-semibold mr-2">
                        Buy again
                      </Text>
                      <Text className="text-white">→</Text>
                    </Pressable>
                  )}

                  {!ticket.isMostRecent && (
                    <View className="flex-row items-center justify-between mt-3">
                      <View className="bg-orange-50 px-3 py-1 rounded">
                        <Text className="text-orange-700 font-medium">
                          {ticket.price}
                        </Text>
                      </View>
                      <Text className="text-[#121212]">→</Text>
                    </View>
                  )}
                </View>
              ))}
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
