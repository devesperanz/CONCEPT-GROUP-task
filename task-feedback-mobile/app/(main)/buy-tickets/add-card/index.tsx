// app/(main)/buy-tickets/add-card.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function AddCardScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [securityCode, setSecurityCode] = useState("");
  const [securityInfoVisible, setSecurityInfoVisible] = useState(false);

  const handleSaveCard = () => {
    // Save card logic
    router.push("/(main)/buy-tickets/success");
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
            Add a Card
          </Text>
          <Text className="text-[#4D4D4D] mb-6">Enter card details to pay</Text>

          {/* Total */}
          <View className="items-end mb-6">
            <Text className="text-[#40843C] text-2xl font-bold">CA$30.00</Text>
          </View>

          {/* Card Details */}
          <Text className="text-lg font-bold text-[#121212] mb-4">
            Card Details
          </Text>

          {/* Name on Card */}
          <View className="mb-4">
            <Text className="text-[#121212] font-medium mb-2">
              Name on card
            </Text>
            <TextInput
              className="border border-gray-200 rounded-full px-4 py-3 text-[#121212]"
              placeholder="Enter name on card"
              placeholderTextColor="#9CA3AF"
              value={cardName}
              onChangeText={setCardName}
            />
          </View>

          {/* Card Number */}
          <View className="mb-4">
            <Text className="text-[#121212] font-medium mb-2">Card number</Text>
            <TextInput
              className="border border-gray-200 rounded-full px-4 py-3 text-[#121212]"
              placeholder="0000 0000 0000 0000"
              placeholderTextColor="#9CA3AF"
              value={cardNumber}
              onChangeText={setCardNumber}
              keyboardType="number-pad"
            />
          </View>

          {/* Expiry and Security Code */}
          <View className="flex-row gap-4 mb-6">
            <View className="flex-1">
              <Text className="text-[#121212] font-medium mb-2">
                Expiration date
              </Text>
              <TextInput
                className="border border-gray-200 rounded-full px-4 py-3 text-[#121212]"
                placeholder="MM/YY"
                placeholderTextColor="#9CA3AF"
                value={expiryDate}
                onChangeText={setExpiryDate}
              />
            </View>
            <View className="flex-1">
              <View className="flex-row items-center mb-2">
                <Text className="text-[#121212] font-medium">
                  Security code
                </Text>
                <Pressable
                  onPress={() => setSecurityInfoVisible(true)}
                  className="ml-2"
                >
                  <MaterialCommunityIcons
                    name="information-outline"
                    size={18}
                    color="#4D4D4D"
                  />
                </Pressable>
              </View>
              <TextInput
                className="border border-gray-200 rounded-full px-4 py-3 text-[#121212]"
                placeholder="CVV"
                placeholderTextColor="#9CA3AF"
                value={securityCode}
                onChangeText={setSecurityCode}
                keyboardType="number-pad"
                secureTextEntry
              />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Save Button */}
      <View className="px-5 py-4 border-t border-gray-100">
        <Pressable
          onPress={handleSaveCard}
          className="bg-[#40843C] py-4 rounded-full items-center"
        >
          <Text className="text-white font-semibold text-lg">
            Save card & Pay
          </Text>
        </Pressable>
      </View>

      {/* Security Code Info Modal */}
      <Modal
        visible={securityInfoVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSecurityInfoVisible(false)}
      >
        <View className="flex-1 bg-black/50">
          <Pressable
            className="flex-1"
            onPress={() => setSecurityInfoVisible(false)}
          />

          <View
            className="bg-white rounded-t-3xl p-6"
            style={{ paddingBottom: insets.bottom + 20 }}
          >
            <View className="items-center mb-6">
              <Image
                source={require("../../../../assets/images/Simplification.png")}
                className="w-full h-48"
                resizeMode="contain"
              />
            </View>

            <Text className="text-lg font-bold text-[#121212] mb-3">
              What is security code?
            </Text>
            <Text className="text-[#4D4D4D] mb-4">
              The 3‑ or 4‑digit number on your card used to verify you have the
              physical card, also called CVV/CVC.
            </Text>

            <Text className="text-[#4D4D4D] mb-4">
              We use it to confirm your card and do not store it.
            </Text>

            {/* Card Illustration */}

            <Pressable
              onPress={() => setSecurityInfoVisible(false)}
              className="border border-[#40843C] py-4 rounded-full items-center"
            >
              <Text className="text-[#40843C] font-semibold">Ok</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
