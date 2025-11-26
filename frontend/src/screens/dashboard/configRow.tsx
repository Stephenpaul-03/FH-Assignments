import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Animated,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../../utils/usetheme';

interface ConfigRowProps {
  searchQuery: string;
  onChangeSearch: (q: string) => void;

  onOpenFilter: () => void;
  onOpenSort: () => void;

  filterType: string | null;
  sortOption: string | null;
  sortDirection: 'asc' | 'desc' | null;

  onRemoveFilter: () => void;
  onRemoveSort: () => void;
  onRemoveDirection: () => void;
}

export default function ConfigRow({
  searchQuery,
  onChangeSearch,

  onOpenFilter,
  onOpenSort,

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
    overflow: 'hidden',
    paddingHorizontal: 18,
    marginBottom: 8,
    justifyContent: 'center',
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
        alignSelf: 'flex-start',
        marginRight: 10,
      }}
    >
      <Text style={{ color: theme.text }}>{label} ✕</Text>
    </TouchableOpacity>
  );

  return (
    <>
      {/* Search + filter + sort row */}
      <View
        style={{
          flexDirection: 'row',
          paddingHorizontal: 18,
          alignItems: 'center',
          gap: 10,
          marginBottom: 8,
        }}
      >
        <TextInput
          placeholder="Search promotions"
          placeholderTextColor={theme.muted}
          value={searchQuery}
          onChangeText={onChangeSearch}
          style={{
            flex: 1,
            paddingHorizontal: 14,
            paddingVertical: 10,
            fontSize: 16,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: theme.border,
            backgroundColor: theme.card,
            color: theme.text,
          }}
        />

        <TouchableOpacity
          style={{
            paddingHorizontal: 14,
            paddingVertical: 10,
            borderRadius: 10,
            borderWidth: 1,
            backgroundColor: theme.card,
            borderColor: theme.border,
          }}
          onPress={onOpenFilter}
        >
          <Text style={{ color: theme.text }}>Filter</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            paddingHorizontal: 14,
            paddingVertical: 10,
            borderRadius: 10,
            borderWidth: 1,
            backgroundColor: theme.card,
            borderColor: theme.border,
          }}
          onPress={onOpenSort}
        >
          <Text style={{ color: theme.text }}>Sort</Text>
        </TouchableOpacity>
      </View>

      {/* Chip Row */}
      <Animated.View style={chipRowStyle}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {filterType && (
            <FilterChip
              label={`Type: ${filterType}`}
              onRemove={onRemoveFilter}
            />
          )}
          {sortOption && (
            <FilterChip
              label={`Sort: ${sortOption}${
                sortDirection ? ` • ${sortDirection}` : ''
              }`}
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
