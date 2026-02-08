import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useTheme } from "../utils/usetheme";

interface Props {
  quantity: number;
  setQuantity: (n: number) => void;
  onAdd: () => void;
}

export default function AddToBasketControl({
  quantity,
  setQuantity,
  onAdd,
}: Props) {
  const { theme } = useTheme();
  const canDecrease = quantity > 1;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.stepper,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <TouchableOpacity
          disabled={!canDecrease}
          onPress={() => setQuantity(quantity - 1)}
          style={[
            styles.stepBtn,
            !canDecrease && styles.disabledBtn,
          ]}
        >
          <Text
            style={[
              styles.symbol,
              { color: theme.text },
              !canDecrease && styles.disabledText,
            ]}
          >
            -
          </Text>
        </TouchableOpacity>
        <Text style={[styles.qty, { color: theme.text }]}>
          {quantity}
        </Text>
        <TouchableOpacity
          onPress={() => setQuantity(quantity + 1)}
          style={styles.stepBtn}
        >
          <Text style={[styles.symbol, { color: theme.text }]}>
            +
          </Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={[
          styles.addBtn,
          { backgroundColor: theme.accent },
        ]}
        onPress={onAdd}
      >
        <Text style={[styles.addText, { color: "#fff" }]}>
          Add to Basket
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 10,
  },

  stepper: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 6,
    paddingHorizontal: 8,
    gap: 6,
    minWidth: 90,
    justifyContent: "space-between",
  },

  stepBtn: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },

  symbol: {
    fontSize: 16,
    fontWeight: "700",
  },

  qty: {
    fontSize: 15,
    fontWeight: "700",
    minWidth: 20,
    textAlign: "center",
  },

  disabledBtn: {
    opacity: 0.3,
  },

  disabledText: {
    opacity: 0.4,
  },

  addBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  addText: {
    fontSize: 15,
    fontWeight: "700",
  },
});
