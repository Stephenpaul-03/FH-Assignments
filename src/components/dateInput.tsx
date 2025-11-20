import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  ViewStyle,
  TextStyle,
} from "react-native";

import { useTheme } from "../utils/usetheme";

export type DateInputProps = {
  value: Date | null;
  onPress: () => void;
  placeholder?: string;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
};

export default function DateInput({
  value,
  onPress,
  placeholder = "Date of birth",
  containerStyle,
  textStyle,
}: DateInputProps) {
  const { theme, isDark } = useTheme();

  const lightShadow = Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
    },
    android: {
      elevation: 20,
    },
    default: {},
  });

  const inputBaseStyle: ViewStyle = {
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.background,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    height: 48,
    justifyContent: "center",
    ...(isDark ? {} : lightShadow),
  };

  const textColorStyle: TextStyle = {
    color: value ? theme.text : theme.muted,
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[inputBaseStyle, containerStyle]}
      activeOpacity={0.7}
    >
      <Text style={[textColorStyle, textStyle]}>
        {value ? value.toDateString() : placeholder}
      </Text>
    </TouchableOpacity>
  );
}
