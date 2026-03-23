import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Image, Pressable, View } from "react-native";
import Animated, { FadeIn, FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <Pressable
      onPress={() => router.push("/(onboarding)/language")}
      style={{ flex: 1, backgroundColor: "#D4E9D7" }}
    >
      <StatusBar style="dark" translucent backgroundColor="transparent" />

      {/* Logo - top right */}
      <Animated.View
        entering={FadeIn.delay(300).duration(800)}
        className="absolute right-5 z-10"
        style={{ top: insets.top + 16 }}
      >
        <View className="w-14 h-14 rounded-3xl absolute right-5 z-10">
          <Image
            source={require("../../assets/images/logo.png")}
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>
      </Animated.View>

      {/* Bus Image - Bottom 65% */}
      <View className="absolute bottom-0 left-0 right-0 w-full h-[65%]">
        <Animated.Image
          entering={FadeInUp.delay(200).duration(1000).springify()}
          source={require("../../assets/images/bus.png")}
          style={{ width: "100%", height: "100%" }}
          resizeMode="cover"
        />
      </View>
    </Pressable>
  );
}
