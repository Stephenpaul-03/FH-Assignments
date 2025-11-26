import React from "react";
import { TouchableOpacity, Text, ViewStyle } from "react-native";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { useTheme } from "../utils/usetheme";

interface GhostPillProps {
  onPress: () => void;
  text: string;
  icon?: "left" | "right" | null;
  style?: ViewStyle;
}

export default function GhostPill({
  onPress,
  text,
  icon = null,
  style,
}: GhostPillProps) {
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        {
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 12,
          paddingVertical: 8,
          borderRadius: 20,
          borderWidth: 1,
          borderColor: theme.border,
          backgroundColor: "transparent",
        },
        style,
      ]}
    >
      {icon === "left" && (
        <ChevronLeft size={16} color={theme.text} style={{ marginRight: 8 }} />
      )}

      <Text style={{ color: theme.text, fontWeight: "600" }}>{text}</Text>

      {icon === "right" && (
        <ChevronRight size={16} color={theme.text} style={{ marginLeft: 8 }} />
      )}
    </TouchableOpacity>
  );
}
