import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  Platform,
} from 'react-native';
import { useTheme } from '../utils/usetheme';
import QuantityStepper from './stepper';

interface Props {
  name: string;
  cost: number;
  isveg?: boolean;
  onPress: () => void;
  quantity?: number;
  onIncrease?: () => void;
  onDecrease?: () => void;
  addons?: string;
  style?: any;
}

export default function ItemCard({
  name,
  cost,
  addons = 'No addons',
  quantity = 1,
  isveg,
  onPress,
  onIncrease,
  onDecrease,
  style,
}: Props) {
  const { theme } = useTheme();
  const finalPrice = cost * quantity;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={1}
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
        },
        style,
      ]}
    >
      <View style={styles.row}>
        <View style={styles.leftSide}>
          <View style={styles.nameRow}>
            {isveg !== undefined && (
              <View
                style={[
                  styles.dot,
                  { backgroundColor: isveg ? '#22c55e' : '#ef4444' },
                ]}
              />
            )}
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={[styles.name, { color: theme.text }]}
            >
              {name}
            </Text>
          </View>

          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[styles.addons, { color: theme.muted }]}
          >
            {addons}
          </Text>
        </View>

        <View style={styles.rightSide}>
          <QuantityStepper
            quantity={quantity}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
          />
          <Text style={[styles.cost, { color: theme.text }]}>
            ₹{finalPrice}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderRadius: 16,
    gap: 8,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  leftSide: {
    flex: 1,
    gap: 4,
  },

  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
  },

  name: {
    fontSize: 16,
    fontWeight: '700',
    flexShrink: 1,
  },

  addons: {
    fontSize: 14,
    fontWeight: '500',
    opacity: 0.8,
  },

  rightSide: {
    alignItems: 'flex-end',
    gap: 6,
  },

  qtyControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  qtyBtnSoft: {
    width: 26,
    height: 26,
    borderRadius: 6,
    backgroundColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
  },

  qtySymbolSoft: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
  },

  qtyText: {
    fontSize: 16,
    fontWeight: '700',
    minWidth: 24,
    textAlign: 'center',
  },

  cost: {
    fontSize: 16,
    fontWeight: '700',
  },
});
