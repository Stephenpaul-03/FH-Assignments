import React from "react";
import { TouchableOpacity, Text, View } from "react-native";
import { X } from "lucide-react-native";
import { useTheme } from "../utils/usetheme";

const FilterChip = ({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) => {
  const { theme } = useTheme();


  return (
    <TouchableOpacity
      onPress={onRemove}
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: theme.card,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: theme.border,
        marginRight: 10,
        shadowColor: theme.text,
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 1,
      }}
    >
      <Text
        style={{
          color: theme.text,
          fontSize: 12,
          marginRight: 6,
        }}
      >
        {label}
      </Text>

      <X size={12} color={theme.accent} strokeWidth={4} />
    </TouchableOpacity>
  );
};

export default FilterChip;
