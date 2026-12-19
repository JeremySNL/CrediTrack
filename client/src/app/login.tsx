import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { Link } from "expo-router";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { useAuth } from "@/features/auth/auth-context";
import { useSlowHint } from "@/features/auth/use-slow-hint";

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const slow = useSlowHint(loading);

  const submit = async () => {
    if (!email.trim() || !password) {
      setError("Ingresa tu correo y contraseña");
      return;
    }

    setError(null);
    setLoading(true);
    try {
      await signIn(email.trim(), password);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error inesperado");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-slate-50"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerClassName="flex-grow justify-center gap-6 p-6"
        keyboardShouldPersistTaps="handled"
      >
        <View className="w-full max-w-md gap-6 self-center">
          <View className="gap-1">
            <Text className="text-3xl font-bold text-slate-900">CrediTrack</Text>
            <Text className="text-base text-slate-600">
              Inicia sesión para ver tus préstamos
            </Text>
          </View>

          <View className="gap-4">
            <Field
              label="Correo"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              placeholder="tu@correo.com"
            />
            <Field
              label="Contraseña"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete="current-password"
              onSubmitEditing={submit}
            />
          </View>

          {error && (
            <Text accessibilityRole="alert" className="text-sm text-red-600">
              {error}
            </Text>
          )}
          {slow && (
            <Text className="text-sm text-slate-500">
              El servidor puede tardar unos segundos en despertar…
            </Text>
          )}

          <Button title="Iniciar sesión" onPress={submit} loading={loading} />

          <Link href="/register" className="text-center text-base text-emerald-700">
            ¿No tienes cuenta? Regístrate
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
