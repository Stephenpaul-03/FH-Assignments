import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from "../utils/usetheme";

type Item = {
  id: string | number;
  name: string;
  category: string;
  subcategory: string | null;
  cost: number;
  isVeg: boolean;
  ingredients: string[];
  addons: string[];
  description?: string;
};

interface Props {
  item: Item;
}

export default function ItemDetails({ item }: Props) {
  const { theme } = useTheme();

  return (
    <View>
      <Text style={[styles.title, { color: theme.text }]}>{item.name}</Text>

      {item.description ? (
        <Text style={[styles.description, { color: theme.muted }]}>
          {item.description}
        </Text>
      ) : null}

      <View style={styles.rowBetween}>
        <Text style={[styles.label, { color: theme.muted }]}>Category</Text>
        <Text style={[styles.value, { color: theme.text }]}>
          {item.category}
        </Text>
      </View>

      <View style={styles.rowBetween}>
        <Text style={[styles.label, { color: theme.muted }]}>Subcategory</Text>
        <Text style={[styles.value, { color: theme.text }]}>
          {item.subcategory ?? "None"}
        </Text>
      </View>

      <View style={styles.rowBetween}>
        <Text style={[styles.label, { color: theme.muted }]}>Diet</Text>

        <View style={styles.dietBox}>
          <View
            style={[
              styles.dot,
              { backgroundColor: item.isVeg ? "#22c55e" : "#ef4444" },
            ]}
          />
          <Text style={[styles.value, { color: theme.text }]}>
            {item.isVeg ? "Veg" : "Non-Veg"}
          </Text>
        </View>
      </View>

      <View style={styles.rowBetween}>
        <Text style={[styles.label, { color: theme.muted }]}>Cost</Text>
        <Text style={[styles.value, { color: theme.text }]}>
          ₹{item.cost}
        </Text>
      </View>

      <View style={styles.row}>
        <View style={styles.column}>
          <Text style={[styles.sectionHeader, { color: theme.text }]}>
            Ingredients
          </Text>

          {item.ingredients.length === 0 ? (
            <Text style={[styles.muted, { color: theme.muted }]}>None</Text>
          ) : (
            item.ingredients.map((ing, i) => (
              <Text key={i} style={[styles.bullet, { color: theme.text }]}>
                • { ing }
              </Text>
            ))
          )}
        </View>

        <View style={styles.column}>
          <Text style={[styles.sectionHeader, { color: theme.text }]}>
            Addons
          </Text>

          {item.addons.length === 0 ? (
            <Text style={[styles.muted, { color: theme.muted }]}>None</Text>
          ) : (
            item.addons.map((a, i) => (
              <Text key={i} style={[styles.bullet, { color: theme.text }]}>
                • { a }
              </Text>
            ))
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 6,
  },
  description: {
    marginBottom: 10,
    fontSize: 13,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
  },
  value: {
    fontSize: 14,
    fontWeight: "600",
  },
  sectionHeader: {
    marginTop: 12,
    marginBottom: 4,
    fontWeight: "700",
    fontSize: 15,
  },
  muted: {
    fontSize: 13,
  },
  bullet: {
    fontSize: 14,
    marginBottom: 2,
  },
  dietBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  column: {
    flex: 1,
    marginRight: 10,
  },
});