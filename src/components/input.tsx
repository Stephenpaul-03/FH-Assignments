import React from 'react';
import { TextInput, View, useColorScheme } from 'react-native';
import { styles, darkStyles } from '../Styles';

interface Props {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  keyboardType?: any;
  containerStyle?: any;
}

export default function CustomInput({
  label,
  value,
  onChangeText,
  keyboardType,
  containerStyle
}: Props) {
  const scheme = useColorScheme();
  const s = scheme === 'dark' ? darkStyles : styles;

  return (
    <View style={containerStyle}>
      <TextInput
        style={s.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={label}
        placeholderTextColor={scheme === 'dark' ? '#888' : '#777'}
        keyboardType={keyboardType}
      />
    </View>
  );
}
