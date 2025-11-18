import React from "react"
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  useColorScheme,
  ViewStyle,
  View
} from "react-native"

interface Props {
  name: string
  cost: number
  isveg?: boolean
  onPress: () => void
  style?: ViewStyle
}

export default function Items({ name, cost, isveg, onPress, style }: Props) {
  const scheme = useColorScheme()
  const isDark = scheme === "dark"

  const colors = {
    text: isDark ? "#e9eef8" : "#1c1d1f",
    muted: isDark ? "#9aa4b2" : "#6b7280",
    border: isDark ? "#1f2937" : "#e7e9ef",
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.row,
        { borderColor: colors.border },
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
        <Text style={[styles.name, { color: colors.text }]}>{name}</Text>
      </View>

      <Text style={[styles.cost, { color: colors.muted }]}>₹{cost}</Text>
    </TouchableOpacity>
  )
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
})
