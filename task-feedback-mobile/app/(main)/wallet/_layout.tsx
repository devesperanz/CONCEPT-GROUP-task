// app/(main)/wallet/_layout.tsx
import { Stack } from "expo-router";

export default function WalletLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="add-money" />
      <Stack.Screen name="payment" />
    </Stack>
  );
}
