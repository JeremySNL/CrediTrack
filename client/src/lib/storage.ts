import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

// SecureStore (Keychain/Keystore) on native; localStorage on web, which has no secure equivalent
export async function getItem(key: string): Promise<string | null> {
  if (Platform.OS === "web") return localStorage.getItem(key);
  return SecureStore.getItemAsync(key);
}

export async function setItem(key: string, value: string): Promise<void> {
  if (Platform.OS === "web") return localStorage.setItem(key, value);
  await SecureStore.setItemAsync(key, value);
}

export async function removeItem(key: string): Promise<void> {
  if (Platform.OS === "web") return localStorage.removeItem(key);
  await SecureStore.deleteItemAsync(key);
}
