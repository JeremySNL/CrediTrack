import { ActivityIndicator, Pressable, Text } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: "primary" | "secondary";
};

export function Button({ title, onPress, loading, variant = "primary" }: Props) {
  const primary = variant === "primary";

  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      accessibilityRole="button"
      className={`items-center justify-center rounded-xl px-4 py-3.5 active:opacity-80 ${
        primary ? "bg-emerald-600" : "border border-slate-300 bg-white"
      } ${loading ? "opacity-60" : ""}`}
    >
      {loading ? (
        <ActivityIndicator color={primary ? "#fff" : "#0f172a"} />
      ) : (
        <Text
          className={`text-base font-semibold ${primary ? "text-white" : "text-slate-900"}`}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}
