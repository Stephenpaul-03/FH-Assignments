import React from 'react';
import { TouchableOpacity, Text, StyleSheet, useColorScheme, ViewStyle, Platform } from 'react-native';

interface Props {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
}

export default function Button({ title, onPress, style }: Props) {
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

  const buttonBaseStyle = isDark
    ? themedStyles.buttonDark
    : { ...themedStyles.buttonLight, ...lightShadow };

  const buttonContainerStyle = [buttonBaseStyle, style];

  return (
    <TouchableOpacity style={buttonContainerStyle} onPress={onPress}>
      <Text style={themedStyles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const themedStyles = StyleSheet.create({
  buttonLight: {
    backgroundColor: '#0b73ff',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  buttonDark: {
    backgroundColor: '#0b73ff',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
