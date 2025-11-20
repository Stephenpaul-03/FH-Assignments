import React from "react";
import {
  TextInput,
  View,
  StyleSheet,
  Platform,
} from "react-native";
import { useTheme } from "../utils/usetheme";

interface Props {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  keyboardType?: any;
  containerStyle?: any;
  inputStyle?: any;
}

export default function CustomInput({
  label,
  value,
  onChangeText,
  keyboardType,
  containerStyle,
  inputStyle,
}: Props) {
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

  const baseInputStyle = {
    borderWidth: 1,
    borderColor: theme.border,
    backgroundColor: theme.background,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 14,
    height: 48,
    color: theme.text,
    justifyContent: "center",
    ...(isDark ? {} : lightShadow),
  };

  const finalInputStyle = [baseInputStyle, inputStyle];

  const placeholderColor = theme.muted;

  return (
    <View style={containerStyle}>
      <TextInput
        style={finalInputStyle}
        value={value}
        onChangeText={onChangeText}
        placeholder={label}
        placeholderTextColor={placeholderColor}
        keyboardType={keyboardType}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
