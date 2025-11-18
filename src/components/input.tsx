import React from 'react';
import {
  TextInput,
  View,
  StyleSheet,
  Platform,
  useColorScheme,
} from 'react-native';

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

  const inputBaseStyle = isDark
    ? themedStyles.inputDark
    : { ...themedStyles.inputLight, ...lightShadow };

  const finalInputStyle = [inputBaseStyle, inputStyle];
  const placeholderColor = isDark ? '#888' : '#777';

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

const themedStyles = StyleSheet.create({
  inputLight: {
    borderWidth: 1,
    borderColor: '#e6e9ef',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 14,
    backgroundColor: '#fff',
    color: '#222',
    height: 48,
    justifyContent: 'center',
  },

  inputDark: {
    borderWidth: 1,
    borderColor: '#162028',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 14,
    backgroundColor: '#0f1316',
    color: '#fff',
    height: 48,
    justifyContent: 'center',
  },
});
