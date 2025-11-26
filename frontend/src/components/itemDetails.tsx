import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../utils/usetheme';
import { Promotion } from '../types/types';

interface Props {
  promo: Promotion;
}

export default function PromotionDetails({ promo }: Props) {
  const { theme } = useTheme();

  const statusColors = {
    active: '#22c55e',
    inactive: '#f59e0b',
    expired: '#ef4444',
  };

  const formatDate = (d: string) => new Date(d).toLocaleDateString();
  const formatTime = (d: string) =>
    new Date(d).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

  const formatValue = () => {
    if (promo.type === 'percentage') return `${promo.value}%`;
    if (promo.type === 'fixed') return `₹${promo.value}`;
    return `${promo.value}`;
  };

  return (
    <View>
      {/* TITLE */}
      <Text style={[styles.title, { color: theme.text }]}>{promo.title}</Text>

      {/* DESCRIPTION */}
      {promo.description ? (
        <Text style={[styles.description, { color: theme.muted }]}>
          {promo.description}
        </Text>
      ) : null}

      {/* MAIN DETAILS TABLE */}
      <View style={[styles.tableBox, { borderColor: theme.border }]}>
        <Row label="Code" value={promo.code} theme={theme} index={0} />
        <Row label="Type" value={promo.type} theme={theme} index={1} />

        <StatusRow promo={promo} theme={theme} index={2} />

        <Row label="Value" value={formatValue()} theme={theme} index={3} />
        <Row
          label="Min Order Value"
          value={`₹${promo.min_order_value}`}
          theme={theme}
          index={4}
        />
        <Row
          label="Usage Limit"
          value={promo.usage_limit ?? 'Unlimited'}
          theme={theme}
          index={5}
        />
        <Row
          label="Used"
          value={`${promo.usage_count} times`}
          theme={theme}
          index={6}
        />
      </View>

      {/* DATES TABLE SEPARATE */}
      <View
        style={[
          styles.tableBox,
          { marginTop: 14, borderColor: theme.border },
        ]}
      >
        <DoubleRow
          leftLabel="Start Date"
          leftValue={formatDate(promo.start_datetime)}
          rightLabel="End Date"
          rightValue={formatDate(promo.end_datetime)}
          theme={theme}
          index={0}
        />

        <DoubleRow
          leftLabel="Start Time"
          leftValue={formatTime(promo.start_datetime)}
          rightLabel="End Time"
          rightValue={formatTime(promo.end_datetime)}
          theme={theme}
          index={1}
        />
      </View>
    </View>
  );
}

function Row({
  label,
  value,
  theme,
  index,
}: {
  label: string;
  value: string | number;
  theme: any;
  index: number;
}) {
  return (
    <View
      style={[
        styles.row,
        {
          backgroundColor: index % 2 === 0 ? theme.card : theme.backgroundAlt,
          borderColor: theme.border,
        },
      ]}
    >
      <Text style={[styles.label, { color: theme.muted }]}>{label}</Text>
      <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
    </View>
  );
}

function StatusRow({
  promo,
  theme,
  index,
}: {
  promo: Promotion;
  theme: any;
  index: number;
}) {
  const statusColors = {
    active: '#22c55e',
    inactive: '#f59e0b',
    expired: '#ef4444',
  };

  return (
    <View
      style={[
        styles.row,
        {
          backgroundColor: index % 2 === 0 ? theme.card : theme.backgroundAlt,
          borderColor: theme.border,
        },
      ]}
    >
      <Text style={[styles.label, { color: theme.muted }]}>Status</Text>
      <View style={styles.statusBox}>
        <View
          style={[
            styles.dot,
            { backgroundColor: statusColors[promo.status] },
          ]}
        />
        <Text style={[styles.value, { color: theme.text }]}>
          {promo.status}
        </Text>
      </View>
    </View>
  );
}

function DoubleRow({
  leftLabel,
  leftValue,
  rightLabel,
  rightValue,
  theme,
  index,
}: {
  leftLabel: string;
  leftValue: string;
  rightLabel: string;
  rightValue: string;
  theme: any;
  index: number;
}) {
  return (
    <View
      style={[
        styles.doubleRow,
        {
          backgroundColor: index % 2 === 0 ? theme.card : theme.backgroundAlt,
          borderColor: theme.border,
        },
      ]}
    >
      <View style={{ flex: 1 }}>
        <Text style={[styles.label, { color: theme.muted }]}>{leftLabel}</Text>
        <Text style={[styles.value, { color: theme.text }]}>{leftValue}</Text>
      </View>

      <View style={{ flex: 1, alignItems: 'flex-end' }}>
        <Text style={[styles.label, { color: theme.muted }]}>{rightLabel}</Text>
        <Text style={[styles.value, { color: theme.text }]}>{rightValue}</Text>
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
  tableBox: {
    borderWidth: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
  },
  doubleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
  },
  label: {
    fontSize: 14,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    maxWidth: '60%',
    textAlign: 'right',
  },
  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
  },
});
