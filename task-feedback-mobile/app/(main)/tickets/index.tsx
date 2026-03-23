// app/tickets/index.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Image, Modal, Pressable, ScrollView, Text, View } from "react-native";
import QRCode from "react-native-qrcode-svg";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Ticket {
  id: number;
  name: string;
  type: string;
  status: "active" | "inactive";
  expiresIn?: string;
  timestamp?: string;
  date?: string;
  activatedAt?: string;
}

const ticketsData: Ticket[] = [
  {
    id: 1,
    name: "Adult 1 Ride",
    type: "Bus",
    status: "active",
    expiresIn: "1h 20m",
    timestamp: "09:10:20",
    date: "12:11:2025",
    activatedAt: "09:10am",
  },
  {
    id: 2,
    name: "Adult 1 Ride",
    type: "Bus",
    status: "inactive",
    timestamp: "09:10:20",
    date: "12:11:2025",
  },
  {
    id: 3,
    name: "Adult 1 Ride",
    type: "Bus",
    status: "inactive",
    timestamp: "09:10:20",
    date: "12:11:2025",
  },
  {
    id: 4,
    name: "Adult 1 Ride",
    type: "Bus",
    status: "inactive",
    timestamp: "09:10:20",
    date: "12:11:2025",
  },
  {
    id: 5,
    name: "Adult 1 Ride",
    type: "Bus",
    status: "inactive",
    timestamp: "09:10:20",
    date: "12:11:2025",
  },
  {
    id: 6,
    name: "Adult 1 Ride",
    type: "Bus",
    status: "inactive",
    timestamp: "09:10:20",
    date: "12:11:2025",
  },
];

export default function AllTicketsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [tickets, setTickets] = useState<Ticket[]>(ticketsData);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [refundMenuVisible, setRefundMenuVisible] = useState(false);
  const [refundTicket, setRefundTicket] = useState<Ticket | null>(null);

  const openTicket = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedTicket(null);
  };

  const openRefundMenu = (ticket: Ticket) => {
    setRefundTicket(ticket);
    setRefundMenuVisible(true);
  };

  const closeRefundMenu = () => {
    setRefundMenuVisible(false);
    setRefundTicket(null);
  };

  const handleRefund = () => {
    console.log("Refunding ticket:", refundTicket?.id);
    // Handle refund logic here
    closeRefundMenu();
  };

  const activateTicket = () => {
    if (selectedTicket) {
      // Update ticket status
      setTickets((prev) =>
        prev.map((t) =>
          t.id === selectedTicket.id
            ? {
                ...t,
                status: "active" as const,
                activatedAt: new Date()
                  .toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                  .toLowerCase(),
              }
            : t
        )
      );
      setSelectedTicket({
        ...selectedTicket,
        status: "active",
        activatedAt: new Date()
          .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
          .toLowerCase(),
      });
    }
  };

  return (
    <View
      className="flex-1 bg-white"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <StatusBar style="dark" />

      {/* Header */}
      <View className="px-5 pt-4 pb-6">
        {/* Back Button */}
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center self-start py-2 px-4 bg-gray-100 rounded-full mb-6"
        >
          <Text className="text-[#121212] mr-1">←</Text>
          <Text className="text-[#121212] font-medium">Back</Text>
        </Pressable>

        {/* Title */}
        <Text className="text-2xl font-bold text-[#121212]">
          All Your Tickets ({tickets.length})
        </Text>
        <Text className="text-[#4D4D4D] mt-1">Tap on one to reveal</Text>
      </View>

      {/* Tickets List */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-5">
          {tickets.map((ticket, index) => (
            <Animated.View
              key={ticket.id}
              entering={FadeInUp.delay(index * 80).duration(400)}
            >
              <Pressable
                onPress={() => openTicket(ticket)}
                className="flex-row items-center justify-between py-4 border-b border-gray-100"
              >
                <View className="flex-1">
                  <Text className="text-lg font-semibold text-[#121212]">
                    {ticket.name}
                  </Text>
                  <Text className="text-[#4D4D4D] mt-1">{ticket.type}</Text>

                  {/* Status Badge */}
                  {ticket.status === "active" ? (
                    <View className="self-start bg-[#FFE1E4] px-3 py-1 rounded-full mt-2">
                      <Text className="text-[#B70012] text-sm font-medium">
                        Active: Expires in {ticket.expiresIn}
                      </Text>
                    </View>
                  ) : (
                    <View className="self-start bg-yellow-50 px-3 py-1 rounded-full mt-2">
                      <Text className="text-yellow-600 text-sm font-medium">
                        Inactive
                      </Text>
                    </View>
                  )}
                </View>

                {/* Actions */}
                <View className="flex-row items-center gap-4">
                  {ticket.status === "inactive" && (
                    <Pressable
                      onPress={(e) => {
                        e.stopPropagation();
                        openRefundMenu(ticket);
                      }}
                    >
                      <MaterialCommunityIcons
                        name="dots-horizontal"
                        size={24}
                        color="#4D4D4D"
                      />
                    </Pressable>
                  )}
                  <Text className="text-[#121212] text-lg">→</Text>
                </View>
              </Pressable>
            </Animated.View>
          ))}
        </View>
      </ScrollView>

      {/* Ticket Detail Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={false}
        onRequestClose={closeModal}
      >
        <View
          className="flex-1 bg-white"
          style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
        >
          {/* Close Button */}
          <Pressable
            onPress={closeModal}
            className="flex-row items-center self-start mx-5 mt-4 mb-6"
          >
            <MaterialCommunityIcons name="close" size={20} color="#121212" />
            <Text className="text-[#121212] ml-2">Close</Text>
          </Pressable>

          {/* Ticket Card */}
          <View className="mx-5 flex-1">
            <View className="border-2 border-[#40843C] rounded-3xl overflow-hidden">
              {/* Ticket Header */}
              <View className="bg-[#40843C] py-4 px-6">
                <Text className="text-white text-center text-lg font-bold uppercase">
                  Adult 1 Single Ride
                </Text>
              </View>

              {/* Ticket Body */}
              <View className="p-6 items-center">
                {/* QR Code - Only show for active tickets */}
                {selectedTicket?.status === "active" && (
                  <View className="mb-6">
                    <QRCode
                      value={`ticket-${selectedTicket.id}-${selectedTicket.timestamp}`}
                      size={180}
                    />
                  </View>
                )}

                {/* Timestamp */}
                <View className="bg-[#F2FFF2] px-6 py-2 rounded-full mb-6">
                  <Text className="text-[#40843C] font-medium">
                    {selectedTicket?.timestamp || "09:10:20"}{" "}
                    {selectedTicket?.date || "12:11:2025"}
                  </Text>
                </View>

                {/* Logo/Image */}
                <View className="w-24 h-24 mb-6">
                  <Image
                    source={require("../../../assets/images/logo.png")}
                    className="w-full h-full"
                    resizeMode="contain"
                  />
                </View>

                {/* Status */}
                <View
                  className={`px-8 py-3 rounded-full ${
                    selectedTicket?.status === "active"
                      ? "bg-[#F2FFF2]"
                      : "bg-orange-50"
                  }`}
                >
                  <Text className="text-[#121212] font-medium">
                    {selectedTicket?.status === "active"
                      ? `Activated ${selectedTicket.activatedAt}`
                      : "Ticket is inactive"}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Activate Button - Only for inactive tickets */}
          {selectedTicket?.status === "inactive" && (
            <View
              className="px-5 pt-4 border-t border-gray-100"
              style={{ paddingBottom: insets.bottom + 16 }}
            >
              <Pressable
                onPress={activateTicket}
                className="bg-[#40843C] py-4 rounded-full items-center"
              >
                <Text className="text-white text-lg font-semibold">
                  Activate for use
                </Text>
              </Pressable>
            </View>
          )}
        </View>
      </Modal>

      {/* Refund Menu Modal */}
      <Modal
        visible={refundMenuVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={closeRefundMenu}
      >
        <View className="flex-1 bg-black/50">
          <Pressable className="flex-1" onPress={closeRefundMenu} />

          <View
            className="bg-white rounded-t-3xl"
            style={{ paddingBottom: insets.bottom + 20 }}
          >
            {/* Header */}
            <View className="flex-row items-center justify-end px-5 py-4 border-b border-gray-100">
              <Pressable
                onPress={closeRefundMenu}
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

            {/* Refund Option */}
            <View className="px-5 pt-4">
              <Pressable
                onPress={handleRefund}
                className="flex-row items-center py-4"
              >
                <View className="w-10 h-10 rounded-full bg-[#F2FFF2] items-center justify-center mr-4">
                  <MaterialCommunityIcons
                    name="refresh"
                    size={20}
                    color="#40843C"
                  />
                </View>
                <View className="flex-1">
                  <Text className="font-medium text-[#121212]">
                    Request refund
                  </Text>
                  <Text className="text-[#4D4D4D] text-sm mt-0.5">
                    Tap to return ticket and get refund
                  </Text>
                </View>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
