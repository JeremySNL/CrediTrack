import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/features/auth/auth-context";

// Placeholder home; the real tabs (Hoy, Clientes, Préstamos) come in the next phases
export default function HomeScreen() {
  const { user, signOut } = useAuth();

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="w-full max-w-md flex-1 justify-center gap-6 self-center p-6">
        <View className="gap-1">
          <Text className="text-3xl font-bold text-slate-900">Hola</Text>
          <Text className="text-base text-slate-600">{user?.email}</Text>
        </View>
        <Button title="Cerrar sesión" variant="secondary" onPress={signOut} />
      </View>
    </SafeAreaView>
  );
}
