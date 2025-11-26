import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Modal from "./modal"; // adjust path if needed
import { useTheme } from "../utils/usetheme";

interface PageSizeModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (size: number) => void;
  options?: number[];
}

export default function PageSizeModal({
  visible,
  onClose,
  onSelect,
  options = [3, 5, 10, 20, 50],
}: PageSizeModalProps) {
  const { theme } = useTheme();

  return (
    <Modal visible={visible} onClose={onClose}>
      <View style={{ padding: 6 }}>
        <Text style={{ color: theme.text, fontSize: 16, marginBottom: 12 }}>
          Items Per Page
        </Text>

        {options.map((size) => (
          <TouchableOpacity
            key={size}
            onPress={() => {
              onSelect(size);
              onClose();
            }}
            style={{ paddingVertical: 8 }}
          >
            <Text style={{ color: theme.text }}>{size}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          onPress={onClose}
          style={{ paddingVertical: 10, alignSelf: "flex-end" }}
        >
          <Text style={{ color: theme.accent }}>Close</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}
