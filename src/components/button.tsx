import React from 'react';
import { TouchableOpacity, Text, ViewStyle } from 'react-native';
import { useColorScheme } from 'react-native';
import { styles, darkStyles } from '../Styles';

interface Props {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
}

export default function Button({ title, onPress, style }: Props) {
  const scheme = useColorScheme();
  const s = scheme === 'dark' ? darkStyles : styles;

  return (
    <TouchableOpacity style={[s.button, style]} onPress={onPress}>
      <Text style={s.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}
