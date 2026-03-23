import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  ONBOARDING_COMPLETE: "onboarding_complete",
  LANGUAGE: "selected_language",
  AUTH_TOKEN: "authToken",
  USER: "user",
};

export const storage = {
  // Onboarding
  setOnboardingComplete: async () => {
    await AsyncStorage.setItem(KEYS.ONBOARDING_COMPLETE, "true");
  },
  isOnboardingComplete: async () => {
    const value = await AsyncStorage.getItem(KEYS.ONBOARDING_COMPLETE);
    return value === "true";
  },

  // Language
  setLanguage: async (code: string) => {
    await AsyncStorage.setItem(KEYS.LANGUAGE, code);
  },
  getLanguage: async () => {
    return await AsyncStorage.getItem(KEYS.LANGUAGE);
  },

  // Auth
  setAuthToken: async (token: string) => {
    await AsyncStorage.setItem(KEYS.AUTH_TOKEN, token);
  },
  getAuthToken: async () => {
    return await AsyncStorage.getItem(KEYS.AUTH_TOKEN);
  },
  clearAuthToken: async () => {
    await AsyncStorage.removeItem(KEYS.AUTH_TOKEN);
  },

  // User
  setUser: async (user: object) => {
    await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
  },
  getUser: async () => {
    const user = await AsyncStorage.getItem(KEYS.USER);
    return user ? JSON.parse(user) : null;
  },

  // Clear all
  clearAll: async () => {
    await AsyncStorage.clear();
  },
};

export default storage;
