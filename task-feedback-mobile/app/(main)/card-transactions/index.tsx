// app/(main)/card-transactions.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Transaction {
  id: number;
  date: string;
  description: string;
  amount: string;
  type: "debit" | "credit";
}

const transactions: { [key: string]: Transaction[] } = {
  "Yesterday, 10th Nov": [
    {
      id: 1,
      date: "Yesterday, 10th Nov",
      description: "Adult 10 Ride",
      amount: "-CA$30.00",
      type: "debit",
    },
  ],
  "Monday 9th Nov": [
    {
      id: 2,
      date: "Monday 9th Nov",
      description: "Deposit",
      amount: "+CA$50.00",
      type: "credit",
    },
    {
      id: 3,
      date: "Monday 9th Nov",
      description: "Senior (65+) 1 Ride",
      amount: "-CA$2.00",
      type: "debit",
    },
  ],
  "Sunday, 8th Nov": [
    {
      id: 4,
      date: "Sunday, 8th Nov",
      description: "Senior (65+) 1 Ride",
      amount: "-CA$2.00",
      type: "debit",
    },
  ],
};

export default function CardTransactionsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { cardId, lastFour, type } = useLocalSearchParams();

  const getCardColor = (cardType: string) => {
    return cardType === "visa" ? "bg-cyan-500" : "bg-teal-600";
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

        {/* Card Info */}
        <View className="flex-row items-center p-4 bg-gray-50 rounded-2xl mb-6">
          <View
            className={`w-16 h-12 rounded-lg ${getCardColor(
              type as string
            )} items-center justify-center mr-4`}
          >
            <Text className="text-white font-bold text-xs uppercase">
              {type}
            </Text>
          </View>
          <View>
            <Text className="font-medium text-[#121212]">
              **** **** **** {lastFour}
            </Text>
            <View className="self-start bg-orange-100 px-2 py-1 rounded mt-1">
              <Text className="text-orange-600 text-xs font-medium">
                Default card
              </Text>
            </View>
          </View>
        </View>

        {/* Transaction History Header */}
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-xl font-bold text-[#121212]">
            Transaction History
          </Text>
          <Pressable className="flex-row items-center gap-1">
            <MaterialCommunityIcons
              name="filter-outline"
              size={20}
              color="#4D4D4D"
            />
            <Text className="text-[#4D4D4D]">Filter</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
        {Object.entries(transactions).map(([date, items]) => (
          <View key={date} className="mb-4">
            {/* Date Header */}
            <Text className="text-[#4D4D4D] text-sm mb-2">{date}</Text>

            {/* Transactions for this date */}
            {items.map((transaction) => (
              <View
                key={transaction.id}
                className="flex-row items-center justify-between py-4 border-b border-gray-100"
              >
                <Text className="font-medium text-[#121212] flex-1">
                  {transaction.description}
                </Text>
                <View className="items-end">
                  <Text
                    className={`font-semibold ${
                      transaction.type === "credit"
                        ? "text-green-600"
                        : "text-[#121212]"
                    }`}
                  >
                    {transaction.amount}
                  </Text>
                  <View
                    className={`px-2 py-1 rounded mt-1 ${
                      transaction.type === "credit"
                        ? "bg-green-50"
                        : "bg-red-50"
                    }`}
                  >
                    <Text
                      className={`text-xs font-medium ${
                        transaction.type === "credit"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {transaction.type === "credit" ? "Credit" : "Debit"}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
