import { Text, TextInput, View, type TextInputProps } from "react-native";

type Props = TextInputProps & { label: string };

export function Field({ label, ...props }: Props) {
  return (
    <View className="gap-1.5">
      <Text className="text-sm font-medium text-slate-700">{label}</Text>
      <TextInput
        className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900"
        placeholderTextColor="#94a3b8"
        {...props}
      />
    </View>
  );
}
