import React from "react";
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  Platform,
} from "react-native";
import { useTheme } from "../utils/usetheme";

interface Props {
  name: string;
  cost: number;
  isveg?: boolean;
  onPress: () => void;

  quantity?: number;
  onIncrease?: () => void;
  onDecrease?: () => void;

  style?: any;
}

export default function ItemCard({
  name,
  cost,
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
      <View style={styles.fullRow}>
        <View style={styles.leftRow}>
          {isveg !== undefined && (
            <View
              style={[
                styles.dot,
                { backgroundColor: isveg ? "#22c55e" : "#ef4444" },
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

          <Text style={[styles.cost, { color: theme.muted }]}>
            ₹{finalPrice}
          </Text>
        </View>

        <View style={styles.qtyRow}>
          <TouchableOpacity style={styles.qtyButton} onPress={onDecrease}>
            <Text style={styles.qtySymbol}>-</Text>
          </TouchableOpacity>

          <Text style={[styles.qtyCount, { color: theme.text }]}>
            {quantity}
          </Text>

          <TouchableOpacity style={styles.qtyButton} onPress={onIncrease}>
            <Text style={styles.qtySymbol}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderRadius: 12,

    ...Platform.select({
      android: { elevation: 3 },
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
      },
    }),
  },

  fullRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  leftRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 1,
    maxWidth: "60%",
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
    flexShrink: 1,
  },

  cost: {
    fontSize: 14,
    fontWeight: "600",
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  qtyButton: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#0b73ff",
    justifyContent: "center",
    alignItems: "center",
  },

  qtySymbol: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  qtyCount: {
    fontSize: 16,
    fontWeight: "600",
    minWidth: 24,
    textAlign: "center",
  },
});
