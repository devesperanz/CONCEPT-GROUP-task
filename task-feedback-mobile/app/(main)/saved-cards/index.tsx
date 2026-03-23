// app/(main)/saved-cards.tsx
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Card {
  id: number;
  lastFour: string;
  type: "visa" | "mastercard";
  isDefault: boolean;
}

const savedCards: Card[] = [
  { id: 1, lastFour: "1234", type: "visa", isDefault: true },
  { id: 2, lastFour: "2014", type: "mastercard", isDefault: false },
  { id: 3, lastFour: "1908", type: "visa", isDefault: false },
];

export default function SavedCardsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const getCardColor = (type: string) => {
    return type === "visa" ? "bg-cyan-500" : "bg-teal-600";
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
        <Text className="text-2xl font-bold text-[#121212] mb-2">
          Saved Cards ({savedCards.length})
        </Text>
        <Text className="text-[#4D4D4D] mb-6">
          Swipe left on a card to delete it and tap on a card to see its
          transactions
        </Text>
      </View>

      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
        {savedCards.map((card) => (
          <Pressable
            key={card.id}
            onPress={() =>
              router.push(
                `/(main)/card-transactions?cardId=${card.id}&lastFour=${card.lastFour}&type=${card.type}`
              )
            }
            className="flex-row items-center p-4 bg-gray-50 rounded-2xl mb-3"
          >
            {/* Card Icon */}
            <View
              className={`w-16 h-12 rounded-lg ${getCardColor(
                card.type
              )} items-center justify-center mr-4`}
            >
              <Text className="text-white font-bold text-xs uppercase">
                {card.type}
              </Text>
            </View>

            {/* Card Info */}
            <View className="flex-1">
              <Text className="font-medium text-[#121212]">
                **** **** **** {card.lastFour}
              </Text>
              {card.isDefault ? (
                <View className="self-start bg-orange-100 px-2 py-1 rounded-full mt-1">
                  <Text className="text-orange-600 text-xs font-medium">
                    Default card
                  </Text>
                </View>
              ) : (
                <View className="self-start bg-green-50 px-2 py-1 rounded mt-1">
                  <Text className="text-green-600 text-xs font-medium">
                    Tap here to set as default
                  </Text>
                </View>
              )}
            </View>

            {/* Arrow */}
            <Text className="text-[#121212] text-lg">→</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
