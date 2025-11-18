import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  ViewStyle,
  TextStyle,
  useColorScheme,
} from "react-native";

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
  const scheme = useColorScheme();
  const isDark = scheme === "dark";

  const lightShadow = Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
    },
    android: {
      elevation: 3,
    },
    default: {},
  });

  const inputBaseStyle = isDark
    ? themedStyles.inputDark
    : { ...themedStyles.inputLight, ...lightShadow };

  const textColorStyle = value
    ? isDark
      ? themedStyles.textFilledDark
      : themedStyles.textFilledLight
    : isDark
    ? themedStyles.textPlaceholderDark
    : themedStyles.textPlaceholderLight;

  const inputContainerStyle = [inputBaseStyle, containerStyle];
  const finalTextStyle = [textColorStyle, textStyle];

  return (
    <TouchableOpacity
      onPress={onPress}
      style={inputContainerStyle}
      activeOpacity={0.7}
    >
      <Text style={finalTextStyle}>
        {value ? value.toDateString() : placeholder}
      </Text>
    </TouchableOpacity>
  );
}

const themedStyles = StyleSheet.create({
  inputLight: {
    borderWidth: 1,
    borderColor: "#e6e9ef",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
    height: 48,
    justifyContent: "center",
  },

  inputDark: {
    borderWidth: 1,
    borderColor: "#162028",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#0f1316",
    height: 48,
    justifyContent: "center",
  },

  textFilledLight: {
    color: "#222",
  },

  textFilledDark: {
    color: "#fff",
  },

  textPlaceholderLight: {
    color: "#777",
  },

  textPlaceholderDark: {
    color: "#888",
  },
});
