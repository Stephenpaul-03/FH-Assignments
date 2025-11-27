import React from "react";
import { TouchableOpacity, Text } from "react-native";
import Modal from "../components/modal";
import { useTheme } from "../utils/usetheme";

export default function ValueTypeModal({
  visible,
  onClose,
  onSelect,
}: {
  visible: boolean;
  onClose: () => void;
  onSelect: (value: string) => void;
}) {
  const { theme } = useTheme();

  const options = [
    { key: "percentage", label: "Percentage (%)" },
    { key: "flat", label: "Flat Amount (₹)" },
    { key: "item", label: "Free Item" },
  ];

  return (
    <Modal visible={visible} onClose={onClose}>
      <Text
        style={{
          fontSize: 18,
          fontWeight: "700",
          marginBottom: 12,
          color: theme.text,
        }}
      >
        Select Value Type
      </Text>

      {options.map((opt) => (
        <TouchableOpacity
          key={opt.key}
          onPress={() => {
            onSelect(opt.key);
            onClose();
          }}
          style={{
            paddingVertical: 14,
            borderBottomWidth: 1,
            borderColor: theme.border,
          }}
        >
          <Text style={{ fontSize: 16, color: theme.text }}>{opt.label}</Text>
        </TouchableOpacity>
      ))}
    </Modal>
  );
}
