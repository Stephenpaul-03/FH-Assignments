import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useColorScheme } from 'react-native';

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
  pickerStyle
}: Props) {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const lightShadow = Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
    },
    android: {
      elevation: 3,
    },
    default: {},
  });

  const wrapperBaseStyle = isDark
    ? themedStyles.wrapperDark
    : { ...themedStyles.wrapperLight, ...lightShadow };

  const wrapperWidthStyle = small
    ? themedStyles.smallWrapper
    : themedStyles.fullWrapper;

  const finalWrapperStyle = [wrapperBaseStyle, wrapperWidthStyle, wrapperStyle];
  const finalPickerStyle = [
    isDark ? themedStyles.pickerDark : themedStyles.pickerLight,
    pickerStyle,
  ];

  const dropdownIconColor = isDark ? '#fff' : '#000';

  const renderedItems = items.map((item, index) => (
    <Picker.Item key={index} label={item.label} value={item.value} />
  ));

  return (
    <View style={containerStyle}>
      <View style={finalWrapperStyle}>
        <Picker
          selectedValue={selectedValue}
          onValueChange={onValueChange}
          dropdownIconColor={dropdownIconColor}
          style={finalPickerStyle}
        >
          {renderedItems}
        </Picker>
      </View>
    </View>
  );
}

const themedStyles = StyleSheet.create({
  wrapperLight: {
    borderWidth: 1,
    borderColor: '#e6e9ef',
    borderRadius: 12,
    backgroundColor: '#fff',
    height: 48,
    marginBottom: 14,
    overflow: 'hidden',
    justifyContent: 'center',
  },

  wrapperDark: {
    borderWidth: 1,
    borderColor: '#162028',
    borderRadius: 12,
    backgroundColor: '#0f1316',
    height: 48,
    marginBottom: 14,
    overflow: 'hidden',
    justifyContent: 'center',
  },

  smallWrapper: {
    width: 96,
  },

  fullWrapper: {
    width: '100%',
  },

  pickerLight: {
    color: '#222',
    width: '100%',
  },

  pickerDark: {
    color: '#fff',
    width: '100%',
  },
});
