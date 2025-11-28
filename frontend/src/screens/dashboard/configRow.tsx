import React, { useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Animated, ViewStyle } from "react-native";
import { useTheme } from "../../utils/usetheme";
import InputField from "../../components/input";

interface ConfigRowProps {
  searchQuery: string;
  filterType: string | null;
  sortOption: string | null;
  sortDirection: "asc" | "desc" | null;
  onChangeSearch: (q: string) => void;
  onOpenFilter: () => void;
  onOpenSort: () => void;
  onRemoveFilter: () => void;
  onRemoveSort: () => void;
  onRemoveDirection: () => void;
}

export default function ConfigRow({
  searchQuery,
  filterType,
  sortOption,
  sortDirection,
  onChangeSearch,
  onOpenFilter,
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
      <View
        style={{
          flexDirection: "row",
          paddingHorizontal: 18,
          alignItems: "flex-end",
          gap: 10,
          marginBottom: 10,
        }}
      >
        <View style={{ flex: 1 }}>
          <InputField
            label="Search promotions"
            value={searchQuery}
            field="search"
            onChange={(f, v) => onChangeSearch(v)}
          />
        </View>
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
