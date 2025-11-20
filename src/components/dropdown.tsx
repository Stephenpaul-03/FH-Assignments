import React from "react";
import { View, StyleSheet, Platform } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useTheme } from "../utils/usetheme";

interface Props {
  label?: string;
  selectedValue: any;
  onValueChange: (value: any) => void;
  items: { label: string; value: any }[];
  containerStyle?: any;
  small?: boolean;
  wrapperStyle?: any;
  pickerStyle?: any;
}

export default function Dropdown({
  selectedValue,
  onValueChange,
  items,
  containerStyle,
  small,
  wrapperStyle,
  pickerStyle,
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

  const wrapperStyleBase = {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    backgroundColor: theme.background,
    height: 48,
    marginBottom: 14,
    overflow: "hidden",
    justifyContent: "center",
    ...(isDark ? {} : lightShadow),
  };

  const widthStyle = small
    ? { width: 96 }
    : { width: "100%" };

  const basePickerStyle = {
    color: theme.text,
    width: "100%",
  };

  const dropdownIconColor = theme.text;

  return (
    <View style={containerStyle}>
      <View style={[wrapperStyleBase, widthStyle, wrapperStyle]}>
        <Picker
          selectedValue={selectedValue}
          onValueChange={onValueChange}
          dropdownIconColor={dropdownIconColor}
          style={[basePickerStyle, pickerStyle]}
        >
          {items.map((item, index) => (
            <Picker.Item key={index} label={item.label} value={item.value} />
          ))}
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({});
