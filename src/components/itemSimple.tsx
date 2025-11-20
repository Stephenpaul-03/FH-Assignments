import React from "react";
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
} from "react-native";
import { useTheme } from "../utils/usetheme";

interface Props {
  name: string;
  cost: number;
  isveg?: boolean;
  onPress: () => void;
  style?: any;
}

export default function ItemSimple({
  name,
  cost,
  isveg,
  onPress,
  style,
}: Props) {
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.6}
      style={[
        styles.row,
        { borderColor: theme.border },
        style,
      ]}
    >
      <View style={styles.leftRow}>
        {isveg !== undefined && (
          <View
            style={[
              styles.dot,
              { backgroundColor: isveg ? "#22c55e" : "#ef4444" },
            ]}
          />
        )}
        <Text numberOfLines={1} style={[styles.name, { color: theme.text }]}>
          {name}
        </Text>
      </View>

      <Text style={[styles.cost, { color: theme.muted }]}>₹{cost}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    marginBottom: 6,
    alignItems: "center",
  },

  leftRow: {
    flexDirection: "row",
    alignItems: "center",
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
    fontWeight: "600",
    flexShrink: 1,
  },

  cost: {
    fontSize: 14,
    fontWeight: "600",
  },
});
