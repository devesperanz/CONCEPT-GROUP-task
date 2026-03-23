import { Text } from "@/components/ui/Text";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  View,
  ViewToken,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ONBOARDING_KEY = "@onboarding_completed";

const { width } = Dimensions.get("window");

export default function IntroScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const slides = [
    {
      id: 1,
      image: require("../../assets/images/037.png"),
      title: "Get Your Tickets in Seconds, No Hassles",
      description:
        "Get tickets fast and keep them ready on your phone. No long lines, no hassle",
    },
    {
      id: 2,
      image: require("../../assets/images/036.png"),
      title: "Keep Track of Your Travel Costs",
      description:
        "Set your budget and let the app help you stay on top of your spending",
    },
    {
      id: 3,
      image: require("../../assets/images/020.png"),
      title: "Always Know When Your Bus Arrives",
      description:
        "Check the latest schedules anytime, so you can plan your trips with confidence",
    },
  ];

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentIndex(viewableItems[0].index);
      }
    }
  ).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const completeOnboarding = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, "false");
      router.push("/(main)");
    } catch (error) {
      console.error("Error saving onboarding status:", error);
      router.push("/(main)");
    }
  };

  const goToNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      completeOnboarding();
    }
  };

  const goToPrevious = () => {
    if (currentIndex > 0) {
      flatListRef.current?.scrollToIndex({ index: currentIndex - 1 });
    }
  };

  const skipOnboarding = () => {
    completeOnboarding();
  };

  const renderSlide = ({ item }: { item: (typeof slides)[0] }) => (
    <View className="items-center px-6 mt-12" style={{ width }}>
      {/* Image */}
      <View className="h-72 w-full items-center justify-center">
        <Image source={item.image} className="w-64 h-64" resizeMode="contain" />
      </View>
      {/* Text Content */}
      <View className="mt-8">
        <Text className="text-2xl font-semibold text-[#121212] text-left mb-3">
          {item.title}
        </Text>
        <Text className="text-base text-[#4D4D4D] text-left leading-6">
          {item.description}
        </Text>
      </View>
    </View>
  );

  return (
    <View
      className="flex-1 bg-white"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <StatusBar style="dark" />

      {/* Skip Button */}
      <Pressable onPress={skipOnboarding} className="self-end px-6 py-4">
        <Text className="text-gray-600 text-base font-medium">Skip</Text>
      </Pressable>

      {/* Carousel */}
      <View className="flex-1">
        <FlatList
          ref={flatListRef}
          data={slides}
          renderItem={renderSlide}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          bounces={false}
        />

        {/* Pagination Dots */}
        <View className="flex-1 flex-row justify-center items-center gap-1 my-6">
          {slides.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full ${
                index === currentIndex ? "w-6 bg-green-700" : "w-6 bg-[#EBEBEB]"
              }`}
            />
          ))}
        </View>
      </View>

      {/* Navigation Buttons - Fixed at bottom */}
      <View className=" flex-row items-center justify-between px-6 pb-6">
        {/* Back Button */}
        {currentIndex > 0 ? (
          <Pressable
            onPress={goToPrevious}
            className="flex-row items-center py-4 px-6 min-w-[100px] justify-center rounded-full border border-[#40843C]"
          >
            <Text className="text-[#40843C] mr-1">←</Text>
            <Text className="text-[#40843C] font-medium">Back</Text>
          </Pressable>
        ) : (
          <View className="py-4 px-6" />
        )}

        {/* Get Started / Next Button */}
        <Pressable
          onPress={goToNext}
          className="flex-row items-center py-4 px-8 rounded-full min-w-[100px] bg-[#40843C] active:bg-[#40843C]"
        >
          <Text className="text-white font-semibold mr-1">
            {currentIndex === slides.length - 1 ? "Get started" : "Next"}
          </Text>
          <Text className="text-white">→</Text>
        </Pressable>
      </View>
    </View>
  );
}
