// app/(main)/schedule/bus-detail.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ScheduleTime {
  id: number;
  time: string;
  from: string;
  status?: "on-time" | "delayed";
}

const scheduleTimes: ScheduleTime[] = [
  { id: 1, time: "09:15am", from: "From Kingsbury stop C", status: "on-time" },
  { id: 2, time: "09:30am", from: "From Kingsbury stop C" },
  { id: 3, time: "09:45am", from: "From Kingsbury stop C" },
  { id: 4, time: "10:00am", from: "From Kingsbury stop C" },
  { id: 5, time: "10:15am", from: "From Kingsbury stop C" },
  { id: 6, time: "10:30am", from: "From Kingsbury stop C" },
  { id: 7, time: "10:45am", from: "From Kingsbury stop C" },
  { id: 8, time: "11:00am", from: "From Kingsbury stop C" },
];

export default function BusDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { busNumber, from } = useLocalSearchParams();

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
          className="flex-row items-center self-start mb-6"
        >
          <Text className="text-[#121212] mr-1">←</Text>
          <Text className="text-[#121212] font-medium">Back</Text>
        </Pressable>

        {/* Header */}
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-2xl font-bold text-[#121212]">{busNumber}</Text>
          <Pressable className="flex-row items-center">
            <MaterialCommunityIcons
              name="clock-outline"
              size={18}
              color="#4D4D4D"
            />
            <Text className="text-[#4D4D4D] ml-1">Today</Text>
          </Pressable>
        </View>
      </View>

      {/* Schedule List */}
      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
        {scheduleTimes.map((schedule) => (
          <View
            key={schedule.id}
            className="flex-row items-center justify-between py-4 border-b border-gray-100"
          >
            <View className="flex-1">
              <Text className="font-bold text-[#121212] text-lg">
                {schedule.time}
              </Text>
              <Text className="text-[#4D4D4D]">{schedule.from}</Text>
            </View>
            {schedule.status === "on-time" && (
              <View className="bg-green-100 px-3 py-2 rounded-lg">
                <Text className="text-[#40843C] font-medium">On time</Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
