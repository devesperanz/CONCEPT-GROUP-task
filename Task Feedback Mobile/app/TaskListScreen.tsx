import { useState, useEffect, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface TaskItem {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

type Filter = "all" | "completed" | "pending";

const FILTERS: { label: string; value: Filter }[] = [
  { label: "All", value: "all" },
  { label: "Completed", value: "completed" },
  { label: "Pending", value: "pending" },
];

export default function TaskListScreen() {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState<Filter>("all");

  useEffect(() => {
    const fetchAllTasks = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos",
        );
        const allTasks = await response.json();
        setTasks(allTasks);
      } catch (err) {
        console.error("Error fetching tasks:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchAllTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const isMatch =
        !searchTerm ||
        task.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchFilter =
        activeFilter === "completed"
          ? task.completed
          : activeFilter === "pending"
            ? !task.completed
            : true;
      return isMatch && matchFilter;
    });
  }, [tasks, searchTerm, activeFilter]);

  const toggleTaskStatus = (taskId: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const renderTask = ({ item }: { item: TaskItem }) => (
    <TouchableOpacity
      onPress={() => toggleTaskStatus(item.id)}
      activeOpacity={0.7}
      className="flex-row items-start gap-3 bg-surface px-4 py-3 mb-2 rounded-2xl border border-surface-subtle"
    >
      {/* Custom checkbox */}
      <View
        className={`w-5 h-5 mt-0.5 rounded-md border-2 items-center justify-center flex-shrink-0 ${
          item.completed
            ? "bg-brand border-brand"
            : "border-content-muted bg-white"
        }`}
      >
        {item.completed && (
          <Text className="text-white text-xs font-bold leading-none">✓</Text>
        )}
      </View>
      <Text
        className={`flex-1 text-sm leading-5 ${
          item.completed
            ? "line-through text-content-muted font-sans"
            : "text-content-primary font-sans"
        }`}
      >
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-surface-page">
      <View className="flex-1 px-4 pt-4">
        {/* Header */}
        <Text className="text-2xl font-bold text-content-primary text-center mb-5">
          All Tasks
        </Text>

        {/* Search */}
        <View className="bg-white rounded-full border border-surface-subtle px-4 py-3 mb-3 flex-row items-center">
          <Text className="text-content-muted mr-2">🔍</Text>
          <TextInput
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholder="Search tasks..."
            placeholderTextColor="#9CA3AF"
            className="flex-1 text-content-primary font-sans text-sm"
          />
          {searchTerm.length > 0 && (
            <Pressable onPress={() => setSearchTerm("")}>
              <Text className="text-content-muted text-base">✕</Text>
            </Pressable>
          )}
        </View>

        {/* Filter tabs */}
        <View className="flex-row gap-2 mb-4">
          {FILTERS.map((f) => (
            <Pressable
              key={f.value}
              onPress={() => setActiveFilter(f.value)}
              className={`flex-1 py-2.5 rounded-full items-center ${
                activeFilter === f.value
                  ? "bg-brand"
                  : "bg-white border border-surface-subtle"
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  activeFilter === f.value
                    ? "text-white font-semibold"
                    : "text-content-secondary"
                }`}
              >
                {f.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Content */}
        {loading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#40843C" />
            <Text className="mt-3 text-content-muted font-sans">
              Loading tasks...
            </Text>
          </View>
        ) : error ? (
          <View className="flex-1 items-center justify-center px-6">
            <Text className="text-4xl mb-3">⚠️</Text>
            <Text className="text-status-error font-semibold text-base text-center">
              Something went wrong
            </Text>
            <Text className="text-content-muted text-sm text-center mt-1">
              Could not fetch tasks. Please try again.
            </Text>
          </View>
        ) : filteredTasks.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <Text className="text-4xl mb-3">📭</Text>
            <Text className="text-content-secondary font-medium text-base">
              No tasks found
            </Text>
            <Text className="text-content-muted text-sm mt-1">
              Try a different search or filter
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredTasks}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderTask}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 24 }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
