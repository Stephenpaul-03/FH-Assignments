import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Platform,
  StyleProp
} from "react-native";
import { useTheme } from "../utils/usetheme";

export type PillProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};


export default function Pill({
  label,
  selected,
  onPress,
  style,
  textStyle,
}: PillProps) {
  const { theme, isDark } = useTheme();

  const lightShadow = Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.08,
      shadowRadius: 6,
    },
    android: {
      elevation: 2,
    },
    default: {},
  });

  const pillStyle: ViewStyle = {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 10,
    marginBottom: 10,
    backgroundColor: selected ? theme.accent : "transparent",
    borderColor: selected ? theme.accent : isDark ? "#aaa" : "#888",
    ...(selected && !isDark ? lightShadow : {}),
  };

  const textColor = selected
    ? "#fff"
    : isDark
    ? theme.text
    : theme.text;

  const pillTextStyle: TextStyle = {
    color: textColor,
    fontWeight: "600",
  };

  return (
    <TouchableOpacity onPress={onPress} style={[pillStyle, style]}>
      <Text style={[pillTextStyle, textStyle]}>{label}</Text>
    </TouchableOpacity>
  );
}
