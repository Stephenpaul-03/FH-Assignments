import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Modal from "./modal";
import { useTheme } from "../utils/usetheme";
import { X } from "lucide-react-native";

type SortOption = "title" | "value" | "start" | "end" | null;

interface SortModalProps {
  visible: boolean;
  onClose: () => void;
  sortOption: SortOption;
  sortDirection: "asc" | "desc" | null;
  onChangeOption: (opt: SortOption) => void;
  onChangeDirection: (dir: "asc" | "desc" | null) => void;
}

export default function SortModal({
  visible,
  onClose,
  sortOption,
  sortDirection,
  onChangeOption,
  onChangeDirection,
}: SortModalProps) {
  const { theme } = useTheme();

  const options: SortOption[] = ["title", "value", "start", "end"];
  const directions = ["asc", "desc"] as const;

  const toTitleCase = (str: string) =>
    str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

  const GhostPill = ({
    label,
    active,
    onPress,
  }: {
    label: string;
    active: boolean;
    onPress: () => void;
  }) => (
    <TouchableOpacity
      onPress={onPress}
      style={{
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: active ? theme.accent : theme.border,
        backgroundColor: active ? theme.accent + "20" : "transparent",
        marginRight: 10,
        marginBottom: 10,
      }}
    >
      <Text
        style={{
          color: active ? theme.accent : theme.text,
          fontWeight: active ? "700" : "500",
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <Modal visible={visible} onClose={onClose} boxStyle={{ padding: 4 }}>
      <View style={{ padding: 12 }}>

        {/* CLOSE BUTTON — TOP RIGHT */}
        <TouchableOpacity
          onPress={onClose}
          style={{
            position: "absolute",
            right: 8,
            top: 8,
            padding: 6,
          }}
        >
          <X size={20} color={theme.text} />
        </TouchableOpacity>

        {/* SORT BY HEADER */}
        <Text
          style={{
            color: theme.text,
            fontSize: 18,
            fontWeight: "700",
            textAlign: "center",
            marginBottom: 12,
          }}
        >
          Sort By
        </Text>

        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center" }}>
          {options.map((opt) => (
            <GhostPill
              key={opt}
              label={toTitleCase(opt!)}
              active={sortOption === opt}
              onPress={() => onChangeOption(opt)}
            />
          ))}
        </View>

        {/* DIVIDER */}
        <View style={{ height: 20 }} />

        {/* DIRECTION HEADER */}
        <Text
          style={{
            color: theme.text,
            fontSize: 18,
            fontWeight: "700",
            textAlign: "center",
            marginBottom: 10,
          }}
        >
          Direction
        </Text>

        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "center" }}>
          {directions.map((dir) => (
            <GhostPill
              key={dir}
              label={dir === "asc" ? "Ascending" : "Descending"}
              active={sortDirection === dir}
              onPress={() => onChangeDirection(dir)}
            />
          ))}
        </View>

      </View>
    </Modal>
  );
}
