import React from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { useTheme } from "../utils/usetheme";

export type SegmentOption = {
  key: string;
  label: string;
}

type SegmentGroupProps = {
  options: SegmentOption[];
  value: string | null;
  onChange: (key: string) => void;
}

export default function SegmentGroup({
  options,
  value,
  onChange,
}: SegmentGroupProps) {
  const { theme } = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        borderRadius: 30,
        borderWidth: 1,
        borderColor: theme.border,
        overflow: "hidden",
        marginVertical: 8,
        backgroundColor: theme.card,
      }}
    >
      {options.map((opt, i) => {
        const active = value === opt.key;

        return (
          <TouchableOpacity
            key={opt.key}
            onPress={() => onChange(opt.key)}
            style={{
              flex: 1,
              paddingVertical: 10,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: active ? `${theme.accent}22` : theme.card,
              borderRightWidth: i < options.length - 1 ? 1 : 0,
              borderRightColor: theme.border,
            }}
          >
            <Text
              style={{
                color: active ? theme.accent : theme.text,
                fontWeight: active ? ("700" as const) : ("500" as const),
              }}
            >
              {opt.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
