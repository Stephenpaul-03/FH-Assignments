import React from "react";
import { TouchableOpacity, Text, ViewStyle } from "react-native";
import { useTheme } from "../utils/usetheme";

interface ChipProps {
  label: string;
  onRemove: () => void;
  style?: ViewStyle;
}

export default function Chip({ label, onRemove, style }: ChipProps) {
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      onPress={onRemove}
      style={[
        {
          backgroundColor: theme.card,
          paddingHorizontal: 10,
          paddingVertical: 6,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: theme.border,
          alignSelf: "flex-start",
          marginRight: 10,
        },
        style,
      ]}
    >
      <Text style={{ color: theme.text }}>{label} ✕</Text>
    </TouchableOpacity>
  );
}
