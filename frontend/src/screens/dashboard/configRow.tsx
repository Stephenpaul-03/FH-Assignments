import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  ViewStyle,
  ScrollView,
} from "react-native";
import { useTheme } from "../../utils/usetheme";
import InputField from "../../components/input";
import FilterChip from "../../components/filterChip";

interface ConfigRowProps {
  searchQuery: string;

  category: string | null;
  filterType: string | null;
  sortOption: string | null;
  sortDirection: "asc" | "desc" | null;

  onChangeSearch: (q: string) => void;
  onOpenFilter: () => void;

  onRemoveCategory: () => void;
  onRemoveFilter: () => void;
  onRemoveSort: () => void;
  onRemoveDirection: () => void;
}

export default function ConfigRow({
  searchQuery,
  category,
  filterType,
  sortOption,
  sortDirection,
  onChangeSearch,
  onOpenFilter,
  onRemoveCategory,
  onRemoveFilter,
  onRemoveSort,
  onRemoveDirection,
}: ConfigRowProps) {
  const { theme } = useTheme();

  const toTitleCase = (str: string) =>
    str.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

  const chipsAnim = useRef(new Animated.Value(0)).current;
  const hasAnyChip = Boolean(category || filterType || sortOption);

  useEffect(() => {
    Animated.timing(chipsAnim, {
      toValue: hasAnyChip ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [hasAnyChip]);

  const chipRowStyle: ViewStyle = {
    height: chipsAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 44],
    }) as any,
    opacity: chipsAnim,
    overflow: "hidden",
    paddingHorizontal: 18,
    marginBottom: 8,
    justifyContent: "center",
  };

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
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          {category && (
            <FilterChip
              label={`Category: ${toTitleCase(category)}`}
              onRemove={onRemoveCategory}
            />
          )}

          {filterType && (
            <FilterChip
              label={`Type: ${toTitleCase(filterType)}`}
              onRemove={onRemoveFilter}
            />
          )}

          {sortOption && (
            <FilterChip
              label={`Sort: ${toTitleCase(sortOption)}${
                sortDirection ? ` • ${toTitleCase(sortDirection)}` : ""
              }`}
              onRemove={() => {
                onRemoveSort();
                onRemoveDirection();
              }}
            />
          )}
        </ScrollView>
      </Animated.View>
    </>
  );
}
