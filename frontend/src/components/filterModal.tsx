import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Modal from "./modal";
import { useTheme } from "../utils/usetheme";

interface FilterModalProps {
  visible: boolean;
  onClose: () => void;
  selectedType: string | null;
  onSelectType: (type: string | null) => void;
}

export default function FilterModal({
  visible,
  onClose,
  selectedType,
  onSelectType,
}: FilterModalProps) {
  const { theme } = useTheme();

  const types = ["percentage", "fixed", "item"];

  return (
    <Modal visible={visible} onClose={onClose}>
      <View style={{ padding: 6 }}>
        <Text style={{ color: theme.text, fontSize: 16, marginBottom: 12 }}>
          Filter by Type
        </Text>

        {types.map((t) => (
          <TouchableOpacity
            key={t}
            onPress={() => onSelectType(t)}
            style={{ paddingVertical: 8 }}
          >
            <Text
              style={{
                color: selectedType === t ? theme.accent : theme.text,
                fontWeight: selectedType === t ? "700" : "400",
              }}
            >
              {t}
            </Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          onPress={() => onSelectType(null)}
          style={{ paddingVertical: 8 }}
        >
          <Text style={{ color: theme.muted }}>Clear Filter</Text>
        </TouchableOpacity>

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
