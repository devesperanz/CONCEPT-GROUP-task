// app/(main)/buy-tickets/payment.tsx
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface TicketItem {
  id: number;
  name: string;
  price: string;
  quantity: number;
}

export default function PaymentScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { tickets, total } = useLocalSearchParams();
  const parsedTickets: TicketItem[] = tickets
    ? JSON.parse(tickets as string)
    : [];

  const [ticketItems, setTicketItems] = useState<TicketItem[]>(parsedTickets);
  const [selectedPayment, setSelectedPayment] = useState<
    "wallet" | "card" | "apple"
  >("wallet");
  const [walletBalance] = useState(100.0);

  const updateQuantity = (id: number, increment: boolean) => {
    setTicketItems((prev) =>
      prev
        .map((ticket) =>
          ticket.id === id
            ? {
                ...ticket,
                quantity: increment
                  ? ticket.quantity + 1
                  : Math.max(0, ticket.quantity - 1),
              }
            : ticket
        )
        .filter((ticket) => ticket.quantity > 0)
    );
  };

  const totalPrice = ticketItems.reduce((sum, t) => {
    const price = parseFloat(t.price.replace("CA$", ""));
    return sum + price * t.quantity;
  }, 0);

  const handlePay = () => {
    if (selectedPayment === "card") {
      router.push({
        pathname: "/(main)/buy-tickets/add-card",
        params: {
          total: totalPrice.toFixed(2),
          ticketCount: ticketItems.length,
        },
      });
    } else {
      router.push("/(main)/buy-tickets/success");
    }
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
            <Text className="text-[#121212] font-medium">Back</Text>
          </Pressable>

          {/* Header */}
          <Text className="text-2xl font-bold text-[#121212] mb-2">
            You&apos;re About to Pay For:
          </Text>
          <Text className="text-[#4D4D4D] mb-6">
            Swipe left on item to remove
          </Text>

          {/* Ticket Items */}
          <View className="mb-4">
            {ticketItems.map((ticket) => (
              <View
                key={ticket.id}
                className="flex-row items-center justify-between py-4 border-b border-gray-100"
              >
                <View>
                  <Text className="font-medium text-[#121212]">
                    {ticket.name}
                  </Text>
                  <Text className="text-[#4D4D4D]">{ticket.price}</Text>
                </View>

                {/* Quantity Controls */}
                <View className="flex-row items-center gap-3">
                  <Pressable
                    onPress={() => updateQuantity(ticket.id, false)}
                    className="w-8 h-8 rounded-full border-2 border-[#40843C] items-center justify-center"
                  >
                    <Text className="text-[#40843C] text-lg font-bold">−</Text>
                  </Pressable>
                  <Text className="text-[#121212] font-semibold w-6 text-center">
                    {ticket.quantity}
                  </Text>
                  <Pressable
                    onPress={() => updateQuantity(ticket.id, true)}
                    className="w-8 h-8 rounded-full bg-[#40843C] items-center justify-center"
                  >
                    <Text className="text-white text-lg font-bold">+</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </View>

          {/* Total */}
          <View className="flex-row justify-between py-4 border-t border-gray-200 mb-8">
            <Text className="text-[#121212] font-medium">Total due</Text>
            <Text className="text-[#40843C] font-bold text-xl">
              CA${totalPrice.toFixed(2)}
            </Text>
          </View>

          {/* Payment Methods */}
          <Text className="text-xl font-bold text-[#121212] mb-2">
            Choose a Payment Method
          </Text>
          <Text className="text-[#4D4D4D] mb-4">
            Tap on an option to choose
          </Text>

          {/* Pay with Wallet */}
          <Pressable
            onPress={() => setSelectedPayment("wallet")}
            className="flex-row items-center py-4 border-b border-gray-100"
          >
            <View className="w-10 h-10 rounded-lg bg-gray-100 items-center justify-center mr-4">
              <Ionicons name="wallet-outline" size={22} color="#121212" />
            </View>
            <View className="flex-1">
              <Text className="font-medium text-[#121212]">
                Pay with Wallet
              </Text>
              <Text className="text-[#40843C] text-sm">
                Balance: CA${walletBalance.toFixed(2)}
              </Text>
            </View>
            <View
              className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                selectedPayment === "wallet"
                  ? "border-[#40843C] bg-[#40843C]"
                  : "border-gray-300"
              }`}
            >
              {selectedPayment === "wallet" && (
                <View className="w-2 h-2 rounded-full bg-white" />
              )}
            </View>
          </Pressable>

          {/* Pay with Card */}
          <Pressable
            onPress={() => setSelectedPayment("card")}
            className="flex-row items-center py-4 border-b border-gray-100"
          >
            <View className="w-10 h-10 rounded-lg bg-gray-100 items-center justify-center mr-4">
              <MaterialCommunityIcons
                name="credit-card-outline"
                size={22}
                color="#121212"
              />
            </View>
            <View className="flex-1">
              <Text className="font-medium text-[#121212]">Pay with Card</Text>
              <Text className="text-[#4D4D4D] text-sm">Tap to add a card</Text>
            </View>
            <View
              className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                selectedPayment === "card"
                  ? "border-[#40843C] bg-[#40843C]"
                  : "border-gray-300"
              }`}
            >
              {selectedPayment === "card" && (
                <View className="w-2 h-2 rounded-full bg-white" />
              )}
            </View>
          </Pressable>

          {/* Pay with Apple Pay */}
          <Pressable
            onPress={() => setSelectedPayment("apple")}
            className="flex-row items-center py-4 border-b border-gray-100"
          >
            <View className="w-10 h-10 rounded-lg bg-gray-100 items-center justify-center mr-4">
              <Ionicons name="logo-apple" size={22} color="#121212" />
            </View>
            <View className="flex-1">
              <Text className="font-medium text-[#121212]">
                Pay with Apple Pay
              </Text>
              <Text className="text-[#4D4D4D] text-sm">
                Tap to pay with apple
              </Text>
            </View>
            <View
              className={`w-6 h-6 rounded-full border-2 items-center justify-center ${
                selectedPayment === "apple"
                  ? "border-[#40843C] bg-[#40843C]"
                  : "border-gray-300"
              }`}
            >
              {selectedPayment === "apple" && (
                <View className="w-2 h-2 rounded-full bg-white" />
              )}
            </View>
          </Pressable>

          {/* Terms */}
          <Text className="text-[#4D4D4D] text-sm text-center mt-6">
            This ticket purchase is subject to accepting the{" "}
            <Text className="text-[#40843C] font-medium">
              terms and conditions
            </Text>
          </Text>
        </View>
      </ScrollView>

      {/* Pay Button */}
      <View className="px-5 py-4 border-t border-gray-100">
        <Pressable
          onPress={handlePay}
          className="bg-[#40843C] py-4 rounded-full flex-row items-center justify-center"
        >
          <Text className="text-white font-semibold text-lg mr-2">
            Make payment
          </Text>
          <Text className="text-white">→</Text>
        </Pressable>
      </View>
    </View>
  );
}
