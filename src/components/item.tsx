import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  View
} from "react-native";

import { useTheme } from "../utils/usetheme";

interface Props {
  name: string;
  cost: number;
  isveg?: boolean;
  onPress: () => void;
  style?: ViewStyle;
}

export default function Items({ name, cost, isveg, onPress, style }: Props) {
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.row,
        { borderColor: theme.border },
        style
      ]}
    >
      <View style={styles.left}>
        {isveg !== undefined && (
          <View
            style={[
              styles.dot,
              { backgroundColor: isveg ? "#22c55e" : "#ef4444" }
            ]}
          />
        )}

        <Text style={[styles.name, { color: theme.text }]}>{name}</Text>
      </View>

      <Text style={[styles.cost, { color: theme.muted }]}>₹{cost}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 9,
    borderBottomWidth: 1,
    marginBottom: 4,
    paddingRight: 6,
    alignItems: "center"
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
  },

  name: {
    fontSize: 15,
  },

  cost: {
    fontSize: 14,
  },
});
