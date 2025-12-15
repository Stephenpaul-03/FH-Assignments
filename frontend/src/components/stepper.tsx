import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../utils/usetheme';

interface Props {
  quantity: number;
  onIncrease?: () => void;
  onDecrease?: () => void;
  style?: any;
}

export default function QuantityStepper({
  quantity,
  onIncrease,
  onDecrease,
  style,
}: Props) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.wrapper,
        { backgroundColor: theme.card, borderColor: theme.border },
        style,
      ]}
    >
      <TouchableOpacity style={styles.btn} onPress={onDecrease ?? (() => {})}>
        <Text style={[styles.symbol, { color: theme.text }]}>-</Text>
      </TouchableOpacity>
      <Text
        style={[styles.qty, { color: theme.text }]}
        onPress={onIncrease ?? (() => {})}
      >
        {quantity}
      </Text>
      <TouchableOpacity style={styles.btn} onPress={onIncrease ?? (() => {})}>
        <Text style={[styles.symbol, { color: theme.text }]}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 6,
    borderWidth: 1,
  },

  btn: {
    paddingHorizontal: 2,
    paddingVertical: 2,
  },

  symbol: {
    fontSize: 14,
    fontWeight: '700',
  },

  qty: {
    fontSize: 14,
    fontWeight: '700',
    minWidth: 24,
    textAlign: 'center',
  },
});
