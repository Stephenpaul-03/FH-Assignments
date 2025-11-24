import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../utils/usetheme';

interface Props {
  totalAmount: number;
  totalCount: number;
}

export default function BasketTotals({ totalAmount, totalCount }: Props) {
  const { theme } = useTheme();

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.floatingBox,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
            shadowColor: theme.text,
          },
        ]}
      >
        <View style={styles.rightBlock}>
          <Text style={[styles.countText, { color: theme.muted }]}>
            {totalCount} {totalCount === 1 ? 'item' : 'items'}
          </Text>

          <Text style={[styles.totalAmount, { color: theme.text }]}>
            ₹{totalAmount}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    padding: 14,
    paddingBottom: 20,
  },

  floatingBox: {
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },

  rightBlock: {
    alignItems: 'flex-end',
  },

  countText: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },

  totalAmount: {
    fontSize: 20,
    fontWeight: '800',
  },
});
