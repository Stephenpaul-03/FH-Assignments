import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  Platform,
} from "react-native";

import { useTheme } from "../utils/usetheme";

interface Props {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
}

export default function Button({ title, onPress, style }: Props) {
  const { theme, isDark } = useTheme();

  const shadow = Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
    },
    android: {
      elevation: 20,
    },
    default: {},
  });

  const lightStyle: ViewStyle = {
    backgroundColor: theme.accent,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    ...shadow,
  };

  const darkStyle: ViewStyle = {
    backgroundColor: "#0a60d0",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#1c2a40",
  };

  const finalStyle = [isDark ? darkStyle : lightStyle, style];

  return (
    <TouchableOpacity style={finalStyle} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
