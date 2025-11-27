import React, { useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Animated, ViewStyle } from "react-native";
import { useTheme } from "../../utils/usetheme";

import InputField from "../../components/input"; // ← your animated floating input

interface ConfigRowProps {
  searchQuery: string;
  onChangeSearch: (q: string) => void;

  onOpenFilter: () => void; // now the ONLY button
  onOpenSort: () => void;   // not used anymore (kept for compatibility)

  filterType: string | null;
  sortOption: string | null;
  sortDirection: "asc" | "desc" | null;

  onRemoveFilter: () => void;
  onRemoveSort: () => void;
  onRemoveDirection: () => void;
}

export default function ConfigRow({
  searchQuery,
  onChangeSearch,

  onOpenFilter, // this will open your unified modal
  onOpenSort,   // legacy
  filterType,
  sortOption,
  sortDirection,

  onRemoveFilter,
  onRemoveSort,
  onRemoveDirection,
}: ConfigRowProps) {
  const { theme } = useTheme();

  const chipsAnim = useRef(new Animated.Value(0)).current;
  const hasAnyChip = Boolean(filterType || sortOption || sortDirection);

  useEffect(() => {
    Animated.timing(chipsAnim, {
      toValue: hasAnyChip ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [hasAnyChip]);

  const chipRowStyle = {
    height: chipsAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 44],
    }),
    opacity: chipsAnim,
    overflow: "hidden",
    paddingHorizontal: 18,
    marginBottom: 8,
    justifyContent: "center",
  } as ViewStyle;

  /* CHIP COMPONENT */
  const FilterChip = ({
    label,
    onRemove,
  }: {
    label: string;
    onRemove: () => void;
  }) => (
    <TouchableOpacity
      onPress={onRemove}
      style={{
        backgroundColor: theme.card,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: theme.border,
        alignSelf: "flex-start",
        marginRight: 10,
      }}
    >
      <Text style={{ color: theme.text }}>{label} ✕</Text>
    </TouchableOpacity>
  );

  return (
    <>
      {/* Search + single action button */}
      <View
        style={{
          flexDirection: "row",
          paddingHorizontal: 18,
          alignItems: "flex-end",
          gap: 10,
          marginBottom: 10,
        }}
      >
        {/* 🔥 Floating label input replacing the old TextInput */}
        <View style={{ flex:1}}>
          <InputField
            label="Search promotions"
            value={searchQuery}
            field="search"
            onChange={(f, v) => onChangeSearch(v)}
          />
        </View>

        {/* 🔥 Single action button */}
        <TouchableOpacity
          style={{
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: theme.border,
            backgroundColor: theme.card,

          }}
          onPress={onOpenFilter}
        >
          <Text style={{ color: theme.text, fontWeight: "600" }}>
            Filters
          </Text>
        </TouchableOpacity>
      </View>

      {/* Chip Row */}
      <Animated.View style={chipRowStyle}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {filterType && (
            <FilterChip label={`Type: ${filterType}`} onRemove={onRemoveFilter} />
          )}

          {sortOption && (
            <FilterChip
              label={`Sort: ${sortOption}${sortDirection ? ` • ${sortDirection}` : ""}`}
              onRemove={() => {
                onRemoveSort();
                onRemoveDirection();
              }}
            />
          )}
        </View>
      </Animated.View>
    </>
  );
}
