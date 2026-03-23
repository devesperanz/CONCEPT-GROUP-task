import { Stack } from "expo-router";

export default function BuyTicketsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="select-tickets" />
      <Stack.Screen name="regulations" />
      <Stack.Screen name="payments" />
      <Stack.Screen name="add-card" />
      <Stack.Screen name="success" />
    </Stack>
  );
}
