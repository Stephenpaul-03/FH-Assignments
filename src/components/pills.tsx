import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Platform,
  useColorScheme,
} from "react-native";

export type PillProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
};

export default function Pill({
  label,
  selected,
  onPress,
  style,
  textStyle,
}: PillProps) {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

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

  const pillBaseStyle = selected
    ? isDark
      ? themedStyles.pillSelectedDark
      : { ...themedStyles.pillSelectedLight, ...lightShadow }
    : isDark
    ? themedStyles.pillUnselectedDark
    : themedStyles.pillUnselectedLight;

  const pillTextStyle = selected
    ? themedStyles.textSelected
    : isDark
    ? themedStyles.textUnselectedDark
    : themedStyles.textUnselectedLight;

  const finalPillStyle = [pillBaseStyle, style];
  const finalTextStyle = [pillTextStyle, textStyle];

  return (
    <TouchableOpacity onPress={onPress} style={finalPillStyle}>
      <Text style={finalTextStyle}>{label}</Text>
    </TouchableOpacity>
  );
}

const themedStyles = StyleSheet.create({
  pillSelectedLight: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 10,
    marginBottom: 10,
    backgroundColor: "#007bff",
    borderColor: "#007bff",
  },

  pillSelectedDark: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 10,
    marginBottom: 10,
    backgroundColor: "#007bff",
    borderColor: "#007bff",
  },

  pillUnselectedLight: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 10,
    marginBottom: 10,
    backgroundColor: "transparent",
    borderColor: "#888",
  },

  pillUnselectedDark: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 10,
    marginBottom: 10,
    backgroundColor: "transparent",
    borderColor: "#aaa",
  },

  textSelected: {
    color: "#fff",
    fontWeight: "600",
  },

  textUnselectedLight: {
    color: "#000",
    fontWeight: "600",
  },

  textUnselectedDark: {
    color: "#fff",
    fontWeight: "600",
  },
});
