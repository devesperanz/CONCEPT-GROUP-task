// app/(main)/wallet/index.tsx (updated with success toast)
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Transaction {
  id: number;
  description: string;
  amount: string;
  type: "debit" | "credit";
}

interface GroupedTransactions {
  [date: string]: Transaction[];
}

const transactionsData: GroupedTransactions = {
  "Yesterday, 10th Nov": [
    { id: 1, description: "Adult 10 Ride", amount: "-CA$30.00", type: "debit" },
  ],
  "Monday 9th Nov": [
    { id: 2, description: "Deposit", amount: "+CA$50.00", type: "credit" },
    {
      id: 3,
      description: "Senior (65+) 1 Ride",
      amount: "-CA$2.00",
      type: "debit",
    },
  ],
  "Sunday, 8th Nov": [
    {
      id: 4,
      description: "Senior (65+) 1 Ride",
      amount: "-CA$2.00",
      type: "debit",
    },
  ],
};

export default function WalletScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { success, newBalance } = useLocalSearchParams();
  const [balance, setBalance] = useState(100.0);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [transactions] = useState<GroupedTransactions>(transactionsData);

  useEffect(() => {
    if (success === "true" && newBalance) {
      setBalance(parseFloat(newBalance as string));
      setShowSuccessToast(true);
      // Auto hide after 5 seconds
      const timer = setTimeout(() => {
        setShowSuccessToast(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [success, newBalance]);

  const hasTransactions = Object.keys(transactions).length > 0;

  return (
    <View
      className="flex-1 bg-white"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <StatusBar style="dark" />

      {/* Success Toast */}
      {showSuccessToast && (
        <Animated.View
          entering={FadeIn.duration(300)}
          exiting={FadeOut.duration(300)}
          className="absolute top-0 left-0 right-0 z-50"
          style={{ paddingTop: insets.top }}
        >
          <View className="mx-4 mt-2 bg-[#40843C] rounded-xl p-4 flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="text-white font-semibold">
                Deposit successful
              </Text>
              <Text className="text-white/80 text-sm">View balance below</Text>
            </View>
            <Pressable
              onPress={() => setShowSuccessToast(false)}
              className="flex-row items-center ml-4"
            >
              <MaterialCommunityIcons name="close" size={18} color="white" />
              <Text className="text-white ml-1">Close</Text>
            </Pressable>
          </View>
        </Animated.View>
      )}

      <View className="px-5 pt-4">
        {/* Back Button */}
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center self-start mb-6"
        >
          <Text className="text-[#121212] mr-1">←</Text>
          <Text className="text-[#121212] font-medium">Back</Text>
        </Pressable>

        {/* Header */}
        <Text className="text-2xl font-bold text-[#121212] mb-1">Wallet</Text>

        {/* Balance */}
        <Text className="text-[#4D4D4D] text-sm mb-1">Balance</Text>
        <Text className="text-3xl font-bold text-[#121212] mb-4">
          CA${balance.toFixed(2)}
        </Text>

        {/* Action Buttons */}
        <View className="flex-row gap-6 mb-8 border-b border-gray-100 pb-6">
          <Pressable
            onPress={() => router.push("/(main)/wallet/add-money")}
            className="flex-row items-center gap-2"
          >
            <Text className="text-[#40843C] font-medium">+ Add money</Text>
          </Pressable>
          <Pressable className="flex-row items-center gap-2">
            <MaterialCommunityIcons
              name="arrow-up-circle-outline"
              size={18}
              color="#4D4D4D"
            />
            <Text className="text-[#4D4D4D] font-medium">Withdraw</Text>
          </Pressable>
        </View>

        {/* Transaction History Header */}
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-xl font-bold text-[#121212]">
            Transaction History
          </Text>
          {hasTransactions && (
            <Pressable className="flex-row items-center gap-1">
              <MaterialCommunityIcons
                name="filter-outline"
                size={18}
                color="#4D4D4D"
              />
              <Text className="text-[#4D4D4D]">Filter</Text>
            </Pressable>
          )}
        </View>
      </View>

      {!hasTransactions ? (
        <View className="flex-1 items-center justify-center px-5">
          <Image
            source={require("../../../assets/images/018.png")}
            className="w-40 h-40 mb-4"
            resizeMode="contain"
          />
          <Text className="text-xl font-bold text-[#121212] mb-2 text-center">
            No past transactions yet
          </Text>
          <Text className="text-[#4D4D4D] text-center px-4">
            After adding funds, select Wallet at payment to view past
            transactions here.
          </Text>
        </View>
      ) : (
        <ScrollView
          className="flex-1 px-5"
          showsVerticalScrollIndicator={false}
        >
          {Object.entries(transactions).map(([date, items]) => (
            <View key={date} className="mb-2">
              <Text className="text-[#4D4D4D] text-sm mb-2">{date}</Text>

              {items.map((transaction) => (
                <View
                  key={transaction.id}
                  className="flex-row items-center justify-between py-4 border-b border-gray-100"
                >
                  <Text className="font-medium text-[#121212] flex-1">
                    {transaction.description}
                  </Text>
                  <View className="items-end">
                    <Text className="font-semibold text-[#121212]">
                      {transaction.amount}
                    </Text>
                    <View
                      className={`px-2 py-0.5 rounded mt-1 ${
                        transaction.type === "credit"
                          ? "bg-green-50"
                          : "bg-red-50"
                      }`}
                    >
                      <Text
                        className={`text-xs font-medium ${
                          transaction.type === "credit"
                            ? "text-green-600"
                            : "text-red-500"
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
      )}
    </View>
  );
}
