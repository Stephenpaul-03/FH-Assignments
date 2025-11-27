import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Modal from "./modal";
import { useTheme } from "../utils/usetheme";

type SortOption = "title" | "value" | "start" | "end" | null;
type FilterType = "percentage" | "fixed" | "item" | null;

interface FilterSortModalProps {
  visible: boolean;
  onClose: () => void;

  selectedType: FilterType;
  sortOption: SortOption;
  sortDirection: "asc" | "desc" | null;

  onApply: (payload: {
    type: FilterType;
    option: SortOption;
    direction: "asc" | "desc" | null;
  }) => void;
}

export default function FilterSortModal({
  visible,
  onClose,
  selectedType,
  sortOption,
  sortDirection,
  onApply,
}: FilterSortModalProps) {
  const { theme } = useTheme();

  const [tempType, setTempType] = useState<FilterType>(selectedType);
  const [tempOption, setTempOption] = useState<SortOption>(sortOption);
  const [tempDirection, setTempDirection] =
    useState<"asc" | "desc" | null>(sortDirection);

  useEffect(() => {
    if (visible) {
      setTempType(selectedType);
      setTempOption(sortOption);
      setTempDirection(sortDirection);
    }
  }, [visible]);

  const types: FilterType[] = ["percentage", "fixed", "item"];
  const options: SortOption[] = ["title", "value", "start", "end"];
  const directions = ["asc", "desc"] as const;

  const toTitleCase = (s: string) =>
    s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

  // More square buttons
  const BoxButton = ({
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
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: active ? theme.accent : theme.border,
        backgroundColor: active ? `${theme.accent}22` : theme.card,
        marginBottom: 10,
        marginRight: 10,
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

  const handleApply = () => {
    onApply({
      type: tempType,
      option: tempOption,
      direction: tempDirection,
    });
    onClose();
  };

  return (
    <Modal visible={visible} onClose={onClose} boxStyle={{ padding: 10 }}>
      <View style={{ padding: 8 }}>

        {/* FILTER SECTION */}
        <Text
          style={{
            color: theme.text,
            fontSize: 18,
            fontWeight: "700",
            marginBottom: 12,
          }}
        >
          Filter by Type
        </Text>

        <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
          {types.map((t) => (
            <BoxButton
              key={t}
              label={toTitleCase(t!)}
              active={tempType === t}
              onPress={() => setTempType(t)}
            />
          ))}
        </View>

        {/* SPACER */}
        <View style={{ height: 20 }} />

        {/* SORT SECTION */}
        <Text
          style={{
            color: theme.text,
            fontSize: 18,
            fontWeight: "700",
            marginBottom: 12,
          }}
        >
          Sort By
        </Text>

        <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
          {options.map((opt) => (
            <BoxButton
              key={opt}
              label={toTitleCase(opt!)}
              active={tempOption === opt}
              onPress={() => setTempOption(opt)}
            />
          ))}
        </View>

        {/* SPACER */}
        <View style={{ height: 20 }} />

        {/* DIRECTION SECTION */}
        <Text
          style={{
            color: theme.text,
            fontSize: 18,
            fontWeight: "700",
            marginBottom: 12,
          }}
        >
          Direction
        </Text>

        <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
          {directions.map((dir) => (
            <BoxButton
              key={dir}
              label={dir === "asc" ? "Ascending" : "Descending"}
              active={tempDirection === dir}
              onPress={() => setTempDirection(dir)}
            />
          ))}
        </View>

        {/* CLEAR ROW */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "flex-start",
            marginTop: 18,
            marginBottom: 8,
          }}
        >
          <TouchableOpacity onPress={() => setTempType(null)}>
            <Text style={{ color: theme.muted, marginRight: 20 }}>
              Clear Filter
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setTempOption(null);
              setTempDirection(null);
            }}
          >
            <Text style={{ color: theme.muted }}>Clear Sort</Text>
          </TouchableOpacity>
        </View>

        {/* APPLY BUTTON */}
        <TouchableOpacity
          onPress={handleApply}
          style={{
            marginTop: 8,
            paddingVertical: 12,
            borderRadius: 10,
            backgroundColor: theme.accent,
            alignItems: "center",
          }}
        >
          <Text style={{ color: theme.background, fontWeight: "700" }}>
            Apply
          </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}
