import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../../utils/usetheme";

export default function EmptyBasket() {
  const navigation = useNavigation();
  const { theme } = useTheme();

  return (
    <View style={styles.emptyBox}>
      <Text style={[styles.emptyText, { color: theme.muted }]}>
        Your Basket Looks Lonely.
      </Text>

        <Text style={[styles.backText, { color: theme.accent }]}>
          Let's Fix That.
        </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  emptyText: {
    fontSize: 17,
    fontWeight: "600",
    textAlign: "center",
  },
  backText: {
    fontSize: 16,
    fontWeight: "700",
  },
});
