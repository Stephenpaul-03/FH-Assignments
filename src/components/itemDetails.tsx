import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';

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
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const colors = {
    text: isDark ? '#e9eef8' : '#1c1d1f',
    muted: isDark ? '#9aa4b2' : '#6b7280',
    border: isDark ? '#1f2937' : '#e7e9ef',
  };

  return (
    <View>
      <Text style={[styles.title, { color: colors.text }]}>{item.name}</Text>
      {item.description ? (
        <Text style={[styles.description, { color: colors.muted }]}>
          {item.description}
        </Text>
      ) : null}
      <View style={styles.rowBetween}>
        <Text style={[styles.label, { color: colors.muted }]}>Category</Text>
        <Text style={[styles.value, { color: colors.text }]}>
          {item.category}
        </Text>
      </View>
      <View style={styles.rowBetween}>
        <Text style={[styles.label, { color: colors.muted }]}>Subcategory</Text>
        <Text style={[styles.value, { color: colors.text }]}>
          {item.subcategory ?? 'None'}
        </Text>
      </View>
      <View style={styles.rowBetween}>
        <Text style={[styles.label, { color: colors.muted }]}>Diet</Text>

        <View style={styles.dietBox}>
          <View
            style={[
              styles.dot,
              { backgroundColor: item.isVeg ? '#22c55e' : '#ef4444' },
            ]}
          />
          <Text style={[styles.value, { color: colors.text }]}>
            {item.isVeg ? 'Veg' : 'Non-Veg'}
          </Text>
        </View>
      </View>

      <View style={styles.rowBetween}>
        <Text style={[styles.label, { color: colors.muted }]}>Cost</Text>
        <Text style={[styles.value, { color: colors.text }]}>₹{item.cost}</Text>
      </View>
      <View style={styles.row}>
        <View style={styles.column}>
          <Text style={[styles.sectionHeader, { color: colors.text }]}>
            Ingredients
          </Text>

          {item.ingredients.length === 0 ? (
            <Text style={[styles.muted, { color: colors.muted }]}>None</Text>
          ) : (
            item.ingredients.map((ing, i) => (
              <Text key={i} style={[styles.bullet, { color: colors.text }]}>
                • {ing}
              </Text>
            ))
          )}
        </View>

        <View style={styles.column}>
          <Text style={[styles.sectionHeader, { color: colors.text }]}>
            Addons
          </Text>

          {item.addons.length === 0 ? (
            <Text style={[styles.muted, { color: colors.muted }]}>None</Text>
          ) : (
            item.addons.map((a, i) => (
              <Text key={i} style={[styles.bullet, { color: colors.text }]}>
                • {a}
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
    fontWeight: '800',
    marginBottom: 6,
  },
  description: {
    marginBottom: 10,
    fontSize: 13,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
  },
  sectionHeader: {
    marginTop: 12,
    marginBottom: 4,
    fontWeight: '700',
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 0,
  },

  column: {
    flex: 1,
    marginRight: 10,
  },
});
