// app/(main)/buy-tickets/select-ticket.tsx
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Image, Modal, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface TicketOption {
  id: number;
  name: string;
  price: string;
  quantity: number;
}

const singleTickets: TicketOption[] = [
  { id: 1, name: "Adult 1 Ride", price: "CA$3.50", quantity: 0 },
  { id: 2, name: "Youth (13-19) 1 Ride", price: "CA$2.50", quantity: 0 },
  { id: 3, name: "Student (ID) 1 Ride", price: "CA$2.50", quantity: 0 },
  { id: 4, name: "Senior (65+) 1 Ride", price: "CA$2.50", quantity: 0 },
  { id: 5, name: "Baby & Tots 1 Ride", price: "CA$0.00", quantity: 0 },
];

export default function SelectTicketScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { type } = useLocalSearchParams();
  const [activeTab, setActiveTab] = useState<"single" | "multiple">("single");
  const [tickets, setTickets] = useState<TicketOption[]>(singleTickets);
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);

  const updateQuantity = (id: number, increment: boolean) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === id
          ? {
              ...ticket,
              quantity: increment
                ? ticket.quantity + 1
                : Math.max(0, ticket.quantity - 1),
            }
          : ticket
      )
    );
  };

  const totalItems = tickets.reduce((sum, t) => sum + t.quantity, 0);
  const totalPrice = tickets.reduce((sum, t) => {
    const price = parseFloat(t.price.replace("CA$", ""));
    return sum + price * t.quantity;
  }, 0);

  const handleContinue = () => {
    setDetailsModalVisible(true);
  };

  const handleProceedFromDetails = () => {
    setDetailsModalVisible(false);
    router.push({
      pathname: "/(main)/buy-tickets/regulations",
      params: {
        tickets: JSON.stringify(tickets.filter((t) => t.quantity > 0)),
        total: totalPrice.toFixed(2),
      },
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
        <Text className="text-2xl font-bold text-[#121212] mb-4">
          Select a {type} Type
        </Text>

        {/* Tabs */}
        <View className="flex-row bg-gray-100 rounded-full p-1 mb-6">
          <Pressable
            onPress={() => setActiveTab("single")}
            className={`flex-1 py-3 rounded-full ${
              activeTab === "single" ? "bg-white" : ""
            }`}
          >
            <Text
              className={`text-center font-medium ${
                activeTab === "single" ? "text-[#121212]" : "text-[#4D4D4D]"
              }`}
            >
              Single rider
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setActiveTab("multiple")}
            className={`flex-1 py-3 rounded-full ${
              activeTab === "multiple" ? "bg-white" : ""
            }`}
          >
            <Text
              className={`text-center font-medium ${
                activeTab === "multiple" ? "text-[#121212]" : "text-[#4D4D4D]"
              }`}
            >
              Multiple tickets
            </Text>
          </Pressable>
        </View>
      </View>

      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
        {tickets.map((ticket) => (
          <View
            key={ticket.id}
            className="flex-row items-center justify-between py-4 border-b border-gray-100"
          >
            <View className="flex-1">
              <Text className="font-medium text-[#121212]">{ticket.name}</Text>
              <Text className="text-[#40843C] font-semibold mt-1">
                {ticket.price}
              </Text>
            </View>

            {/* Quantity Controls */}
            <View className="flex-row items-center gap-3">
              <Pressable
                onPress={() => updateQuantity(ticket.id, false)}
                className="w-8 h-8 rounded-full border border-[#40843C] items-center justify-center"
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
      </ScrollView>

      {/* Bottom Bar */}
      {totalItems > 0 && (
        <View className="px-5 py-4 border-t border-gray-100">
          <Pressable
            onPress={handleContinue}
            className="bg-[#40843C] py-4 rounded-full flex-row items-center justify-center"
          >
            <Text className="text-white font-semibold mr-2">
              Pay CA${totalPrice.toFixed(2)}
            </Text>
            <Text className="text-white">→</Text>
          </Pressable>
        </View>
      )}

      {/* Ticket Details Modal */}
      <Modal
        visible={detailsModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setDetailsModalVisible(false)}
      >
        <View className="flex-1 bg-black/50">
          <Pressable
            className="flex-1"
            onPress={() => setDetailsModalVisible(false)}
          />

          <View
            className="bg-white rounded-t-3xl p-6"
            style={{ paddingBottom: insets.bottom + 20 }}
          >
            {/* Info Icon */}
            <View className="items-center mb-4">
              <Image
                source={require("../../../../assets/images/048.png")}
                className="w-32 h-32"
                resizeMode="contain"
              />
            </View>

            <Text className="text-xl font-bold text-[#121212] text-center mb-3">
              Ticket Details
            </Text>
            <Text className="text-[#4D4D4D] text-center mb-6">
              This ticket can only be transferred to another on Friday,
              Saturday, Sundays, Holidays, Highway Expressway is $4.00. Shall
              you be paying with PressTo Pay then use the wallet.
            </Text>

            <Pressable
              onPress={handleProceedFromDetails}
              className="bg-[#40843C] py-4 rounded-full items-center"
            >
              <Text className="text-white font-semibold">Okay, Continue</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
