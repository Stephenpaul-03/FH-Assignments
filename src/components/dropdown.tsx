import React from 'react';
import { View, Text } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useColorScheme } from 'react-native';
import { styles, darkStyles } from '../Styles';

interface Props {
  label?: string;
  selectedValue: any;
  onValueChange: (value: any) => void;
  items: { label: string; value: any }[];
  containerStyle?: any;
  small?: boolean;
}

export default function Dropdown({
  label,
  selectedValue,
  onValueChange,
  items,
  containerStyle,
  small
}: Props) {
  const scheme = useColorScheme();
  const s = scheme === 'dark' ? darkStyles : styles;

  return (
    <View style={containerStyle}>
      <View style={small ? [s.countryPickerWrapper] : [s.pickerWrapper]}>
        <Picker
          selectedValue={selectedValue}
          onValueChange={onValueChange}
          dropdownIconColor={scheme === 'dark' ? '#fff' : '#000'}
          style={{ color: scheme === 'dark' ? '#fff' : '#222' }}
        >
          {items.map((item, index) => (
            <Picker.Item key={index} label={item.label} value={item.value} />
          ))}
        </Picker>
      </View>
    </View>
  );
}
