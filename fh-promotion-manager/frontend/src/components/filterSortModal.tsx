import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Pressable,
  StyleSheet,
} from "react-native";
import { useTheme } from "../utils/usetheme";
import { BlurView } from "@react-native-community/blur";
import SegmentGroup, { SegmentOption } from "./segmentGroup";

type SortOption = "title" | "value" | "start" | "end" | null;
type FilterType = "percentage" | "fixed" | "item" | null;
type PromoCategory = "coupon" | "discount" | null;

type Props = {
  open: boolean;
  selectedCategory: PromoCategory;
  selectedType: FilterType;
  sortOption: SortOption;
  sortDirection: "asc" | "desc" | null;

  onApply: (payload: {
    category: PromoCategory;
    type: FilterType;
    option: SortOption;
    direction: "asc" | "desc" | null;
  }) => void;

  onClose: () => void;
};

export default function FilterSortPanel({
  open,
  selectedCategory,
  selectedType,
  sortOption,
  sortDirection,
  onApply,
  onClose,
}: Props) {
  const { theme, isDark } = useTheme();

  const [contentHeight, setContentHeight] = useState<number | null>(null);
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(0)).current;

  const [tempCategory, setTempCategory] = useState<PromoCategory>(
    selectedCategory
  );
  const [tempType, setTempType] = useState<FilterType>(selectedType);
  const [tempOption, setTempOption] = useState<SortOption>(sortOption);
  const [tempDirection, setTempDirection] =
    useState<"asc" | "desc" | null>(sortDirection);

  const categoryOptions: SegmentOption[] = [
    { key: "coupon", label: "Coupon" },
    { key: "discount", label: "Discount" },
  ];

  const filterOptions: SegmentOption[] = [
    { key: "percentage", label: "Percentage" },
    { key: "fixed", label: "Fixed" },
    { key: "item", label: "Item" },
  ];

  const sortOptions: SegmentOption[] = [
    { key: "title", label: "Title" },
    { key: "value", label: "Value" },
    { key: "start", label: "Start Date" },
    { key: "end", label: "End Date" },
  ];

  const directionOptions: SegmentOption[] = [
    { key: "asc", label: "Ascending" },
    { key: "desc", label: "Descending" },
  ];

  const animatePanel = (toValue: number) => {
    Animated.parallel([
      Animated.timing(animatedHeight, {
        toValue,
        duration: 220,
        useNativeDriver: false,
      }),
      Animated.timing(fade, {
        toValue: toValue > 0 ? 1 : 0,
        duration: 180,
        useNativeDriver: false,
      }),
    ]).start();
  };

  useEffect(() => {
    if (open) {
      setTempCategory(selectedCategory);
      setTempType(selectedType);
      setTempOption(sortOption);
      setTempDirection(sortDirection);

      if (contentHeight !== null) animatePanel(contentHeight);
    } else {
      animatePanel(0);
    }
  }, [open, contentHeight]);

  const handleApply = () => {
    onApply({
      category: tempCategory,
      type: tempType,
      option: tempOption,
      direction: tempDirection,
    });
    onClose();
  };

  const handleClear = () => {
    setTempCategory(null);
    setTempType(null);
    setTempOption(null);
    setTempDirection(null);
  };

  const Content = (
    <View style={{ padding: 20 }}>
      <Text style={{fontWeight:600}}>Promo Category</Text>
      <SegmentGroup
        options={categoryOptions}
        value={tempCategory}
        onChange={(v) => setTempCategory(v as PromoCategory)}
      />

      <Text style={{ marginTop: 14, fontWeight:600 }}>Filter by Type</Text>
      <SegmentGroup
        options={filterOptions}
        value={tempType}
        onChange={(v) => setTempType(v as FilterType)}
      />

      <Text style={{ marginTop: 14,fontWeight:600}}>Sort By</Text>
      <SegmentGroup
        options={sortOptions}
        value={tempOption}
        onChange={(v) => setTempOption(v as SortOption)}
      />

      <Text style={{ marginTop: 14,fontWeight:600}}>Direction</Text>
      <SegmentGroup
        options={directionOptions}
        value={tempDirection}
        onChange={(v) => setTempDirection(v as "asc" | "desc")}
      />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",       
          marginTop: 20,
        }}
      >
        <TouchableOpacity
          onPress={handleClear}
          style={{
            justifyContent: "center",
            paddingVertical: 10,
          }}
        >
          <Text
            style={{
              color: theme.muted,
              fontWeight: 600,
            }}
          >
            Clear
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleApply}
          style={{
            paddingVertical: 10,
            paddingHorizontal: 20,
            backgroundColor: theme.accent,
            borderRadius: 10,
          }}
        >
          <Text
            style={{
              color: theme.background,
              fontWeight: 700,
            }}
          >
            Apply
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <>
      {open && (
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { opacity: fade, zIndex: 9999, elevation: 20 },
          ]}
          pointerEvents={open ? "auto" : "none"}
        >
          <Pressable onPress={onClose} style={{ flex: 1 }}>
            <BlurView
              style={StyleSheet.absoluteFill}
              blurType={isDark ? "dark" : "light"}
              blurAmount={3}
              reducedTransparencyFallbackColor={
                isDark ? "#00000088" : "#ffffff88"
              }
            />
          </Pressable>
        </Animated.View>
      )}

      <Animated.View
        style={{
          overflow: "hidden",
          marginHorizontal: 18,
          marginVertical: 10,
          borderRadius:20,
          borderWidth: 1,
          borderColor: theme.border,
          backgroundColor: theme.card,
          height: animatedHeight,
          opacity: fade,
          zIndex: 10000,
          elevation: 20,
        }}
      >
        {contentHeight === null && (
          <View
            style={{ position: "absolute", opacity: 0, left: 0, right: 0 }}
            onLayout={(e) => {
              const h = e.nativeEvent.layout.height;
              setContentHeight(h);
              if (open) animatePanel(h);
            }}
          >
            {Content}
          </View>
        )}

        {contentHeight !== null && Content}
      </Animated.View>
    </>
  );
}

const styles = {
  sectionHeader: (theme: any) => ({
    color: theme.text,
    fontWeight: 700,
  }),
};
