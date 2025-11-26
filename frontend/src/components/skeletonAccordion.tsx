import React from "react";
import { View, StyleSheet } from "react-native";
import { useTheme } from "../utils/usetheme";

export default function SkeletonAccordion() {
  const { theme } = useTheme();

  return (
    <View style={[styles.box, { borderColor: theme.border }]}>
      <View style={[styles.header, { backgroundColor: theme.card }]} />
      <View style={[styles.item, { backgroundColor: theme.card }]} />
      <View style={[styles.item, { backgroundColor: theme.card }]} />
      <View style={[styles.item, { backgroundColor: theme.card }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,
    borderRadius: 12,
    marginBottom: 16,
    padding: 12,
  },
  header: {
    height: 24,
    borderRadius: 8,
    marginBottom: 16,
  },
  item: {
    height: 44,
    borderRadius: 8,
    marginBottom: 10,
  },
});
