// app/(main)/wallet/add-money.tsx
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const quickAmounts = [
  "CA$5.00",
  "CA$10.00",
  "CA$20.00",
  "CA$40.00",
  "CA$60.00",
  "CA$80.00",
  "CA$100.00",
  "CA$120.00",
  "CA$150.00",
];

export default function AddMoneyScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedAmount, setSelectedAmount] = useState("CA$40.00");
  const [customAmount, setCustomAmount] = useState("");
  const [currentBalance] = useState(100.0);

  const getSelectedValue = () => {
    if (customAmount) {
      return parseFloat(customAmount) || 0;
    }
    return parseFloat(selectedAmount.replace("CA$", "")) || 0;
  };

  const getNewBalance = () => {
    return currentBalance + getSelectedValue();
  };

  const handleContinue = () => {
    const amount = getSelectedValue();
    router.push({
      pathname: "/(main)/wallet/payment",
      params: { amount: amount.toFixed(2) },
    });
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
            className="flex-row items-center self-start mb-6"
          >
            <Text className="text-[#121212] mr-1">←</Text>
            <Text className="text-[#121212] font-medium">Back</Text>
          </Pressable>

          {/* Header */}
          <Text className="text-2xl font-bold text-[#121212] mb-6">Wallet</Text>

          {/* Balance Display */}
          <View className="flex-row justify-between mb-8">
            <View>
              <Text className="text-[#4D4D4D] text-sm mb-1">
                Current Balance
              </Text>
              <Text className="text-2xl font-bold text-[#121212]">
                CA${currentBalance.toFixed(2)}
              </Text>
            </View>
            <View className="items-end">
              <Text className="text-[#4D4D4D] text-sm mb-1">After Deposit</Text>
              <Text className="text-2xl font-bold text-purple-500">
                CA${getNewBalance().toFixed(2)}
              </Text>
            </View>
          </View>

          {/* Choose Amount */}
          <Text className="text-lg font-bold text-[#121212] mb-4">
            Choose an Amount to Add
          </Text>

          <View className="flex-row flex-wrap gap-3 mb-8">
            {quickAmounts.map((amount) => {
              const isSelected = selectedAmount === amount && !customAmount;
              return (
                <Pressable
                  key={amount}
                  onPress={() => {
                    setSelectedAmount(amount);
                    setCustomAmount("");
                  }}
                  className={`px-4 py-3 rounded-full border-2 ${
                    isSelected
                      ? "border-[#40843C] bg-green-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <Text
                    className={`font-medium ${
                      isSelected ? "text-[#40843C]" : "text-[#121212]"
                    }`}
                  >
                    {amount}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Custom Amount */}
          <Text className="text-lg font-bold text-[#121212] mb-2">
            Or Type a Custom Amount
          </Text>
          <Text className="text-[#4D4D4D] text-sm mb-4">
            You can choose any amount between CA$5.00 to CA$150.00
          </Text>

          <View className="flex-row items-center border border-gray-200 rounded-xl px-4 py-3 mb-6">
            <Text className="text-[#121212] font-medium mr-2">$</Text>
            <TextInput
              className="flex-1 text-[#121212] text-base"
              placeholder="Type amount here"
              placeholderTextColor="#9CA3AF"
              value={customAmount}
              onChangeText={(text) => {
                setCustomAmount(text);
              }}
              keyboardType="decimal-pad"
            />
          </View>
        </View>
      </ScrollView>

      {/* Continue Button */}
      <View className="px-5 py-4 border-t border-gray-100">
        <Pressable
          onPress={handleContinue}
          className="bg-[#40843C] py-4 rounded-full flex-row items-center justify-center"
        >
          <Text className="text-white font-semibold text-lg mr-2">
            Continue
          </Text>
          <Text className="text-white">→</Text>
        </Pressable>
      </View>
    </View>
  );
}
