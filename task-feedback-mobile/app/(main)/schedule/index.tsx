// app/(main)/schedule/index.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface BusSchedule {
  id: number;
  busNumber: string;
  from: string;
  frequency: string;
  time: string;
}

const scheduleResults: BusSchedule[] = [
  {
    id: 1,
    busNumber: "Bus 230",
    from: "From Kingsbury stop C",
    frequency: "Every 15 min",
    time: "At 09:15am",
  },
  {
    id: 2,
    busNumber: "Bus 25",
    from: "From Lark stop C",
    frequency: "Every 15 min",
    time: "At 09:35am",
  },
  {
    id: 3,
    busNumber: "Bus 25",
    from: "From Mines stop C",
    frequency: "Every 15 min",
    time: "At 09:50am",
  },
];

export default function ScheduleScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [results, setResults] = useState<BusSchedule[]>([]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setHasSearched(true);
      setResults(scheduleResults);
    }
  };

  const handleBusSelect = (bus: BusSchedule) => {
    router.push({
      pathname: "/(main)/schedule/bus-detail",
      params: { busNumber: bus.busNumber, from: bus.from },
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
          className="flex-row items-center self-start mb-6"
        >
          <Text className="text-[#121212] mr-1">←</Text>
          <Text className="text-[#121212] font-medium">Back</Text>
        </Pressable>

        {/* Header */}
        <Text className="text-2xl font-bold text-[#121212] mb-6">
          Find your Schedule
        </Text>

        {/* Search Bar */}
        <View className="flex-row items-center bg-gray-100 rounded-xl px-4 py-3 mb-6">
          <TextInput
            className="flex-1 text-[#121212]"
            placeholder="Search destination or bus here"
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
          />
          <Pressable
            onPress={handleSearch}
            className="w-8 h-8 rounded-full bg-[#40843C] items-center justify-center"
          >
            <MaterialCommunityIcons name="magnify" size={20} color="white" />
          </Pressable>
        </View>

        {/* Route Display (only shown after search) */}
        {hasSearched && results.length > 0 && (
          <View className="flex-row items-start mb-6">
            {/* Route Dots */}
            <View className="items-center mr-3 pt-1">
              <View className="w-3 h-3 rounded-full bg-[#40843C]" />
              <View className="w-0.5 h-10 bg-[#40843C]" />
              <View className="w-3 h-3 rounded-full border-2 border-[#40843C]" />
            </View>

            {/* Route Names */}
            <View className="flex-1">
              <Text className="font-bold text-[#121212] text-lg mb-6">
                Stanford Road
              </Text>
              <Text className="font-bold text-[#121212] text-lg">
                Minesbrue Road
              </Text>
            </View>

            {/* Filter Time */}
            <Pressable className="flex-row items-center">
              <MaterialCommunityIcons
                name="clock-outline"
                size={18}
                color="#4D4D4D"
              />
              <Text className="text-[#4D4D4D] ml-1">Filter Time</Text>
            </Pressable>
          </View>
        )}
      </View>

      {!hasSearched ? (
        /* Empty State */
        <View className="flex-1 items-center justify-center px-5">
          <Image
            source={require("../../../assets/images/trialIcon.png")}
            className="w-48 h-48 mb-4"
            resizeMode="contain"
          />
          <Text className="text-xl font-bold text-[#121212] mb-2">
            Ready to go?
          </Text>
          <Text className="text-[#4D4D4D] text-center px-4">
            Find your bus by typing a bus number or destination in the search
            bar above.
          </Text>
        </View>
      ) : (
        /* Results */
        <ScrollView
          className="flex-1 px-5"
          showsVerticalScrollIndicator={false}
        >
          {results.map((bus) => (
            <Pressable
              key={bus.id}
              onPress={() => handleBusSelect(bus)}
              className="flex-row items-center justify-between py-4 border-b border-gray-100"
            >
              <View className="flex-1">
                <Text className="font-bold text-[#121212] text-lg">
                  {bus.busNumber}
                </Text>
                <Text className="text-[#4D4D4D]">{bus.from}</Text>
                <Text className="text-[#40843C] text-sm">{bus.frequency}</Text>
              </View>
              <View className="flex-row items-center">
                <View className="bg-blue-50 px-3 py-2 rounded-lg mr-3">
                  <Text className="text-blue-700 font-medium">{bus.time}</Text>
                </View>
                <Text className="text-[#121212]">→</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
