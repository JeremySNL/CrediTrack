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

export default function RegisterScreen() {
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const slow = useSlowHint(loading);

  const submit = async () => {
    if (!name.trim() || !email.trim() || !password) {
      setError("Completa todos los campos");
      return;
    }

    setError(null);
    setLoading(true);
    try {
      await signUp(name.trim(), email.trim(), password);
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
            <Text className="text-3xl font-bold text-slate-900">Crear cuenta</Text>
            <Text className="text-base text-slate-600">
              Registra tu usuario para empezar a llevar tus préstamos
            </Text>
          </View>

          <View className="gap-4">
            <Field
              label="Nombre"
              value={name}
              onChangeText={setName}
              autoComplete="name"
            />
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
              autoComplete="new-password"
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

          <Button title="Crear cuenta" onPress={submit} loading={loading} />

          <Link href="/login" className="text-center text-base text-emerald-700">
            ¿Ya tienes cuenta? Inicia sesión
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
