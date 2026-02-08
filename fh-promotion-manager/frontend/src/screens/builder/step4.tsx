import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../../utils/usetheme";
import Button from "../../components/button";

type Props = {
  form: any;
  back: () => void;
  submitFinal: () => void;
}

export default function Step4Review({ form, back, submitFinal }: Props) {
  const { theme } = useTheme();
  const formatTime = (date: Date | null) => {
    if (!date) return "";
    return date.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  const formatDate = (date: Date | null) => {
    if (!date) return "";
    return date.toLocaleDateString("en-GB");
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: "space-between" }}>
      <View style={{ flex: 1, justifyContent: "center" }}>
        <Text
          style={{
            fontSize: 20,
            color: theme.text,
            fontWeight: "800",
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          Final check. Everything look good?
        </Text>
        <View
          style={[
            styles.tableBox,
            {
              borderColor: theme.border,
              backgroundColor: theme.card,
            },
          ]}
        >
          <Row theme={theme} label="Name" value={form.name} index={0} />
          {form.description ? (
            <Row theme={theme} label="Description" value={form.description} index={1} />
          ) : null}
          <Row
            theme={theme}
            label="Value Type"
            value={form.valueType}
            index={2}
          />
          <Row
            theme={theme}
            label="Value / Item Detail"
            value={form.value}
            index={3}
          />
          <Row
            theme={theme}
            label="Minimum Cost"
            value={form.minCost || "0"}
            index={4}
          />
          <Row
            theme={theme}
            label="Usage Limit"
            value={form.usageLimit || "Unlimited"}
            index={5}
          />
          {form.couponCode ? (
            <Row
              theme={theme}
              label="Coupon Code"
              value={form.couponCode}
              index={6}
            />
          ) : null}
        </View>
        <View
          style={[
            styles.tableBox,
            {
              borderColor: theme.border,
              backgroundColor: theme.card,
              marginTop: 16,
            },
          ]}
        >
          <DoubleRow
            theme={theme}
            leftLabel="Start Date"
            leftValue={formatDate(form.startDate)}
            rightLabel="End Date"
            rightValue={formatDate(form.endDate)}
            index={0}
          />
          <DoubleRow
            theme={theme}
            leftLabel="Start Time"
            leftValue={formatTime(form.startTime)}
            rightLabel="End Time"
            rightValue={formatTime(form.endTime)}
            index={1}
          />
        </View>
      </View>
      <View style={{ flexDirection: "row", gap: 12, marginBottom: 10 }}>
        <Button
          title="Previous Step"
          onPress={back}
          style={{
            flex: 1,
            backgroundColor: theme.card,
            borderWidth: 1,
            borderColor: theme.border,
          }}
        />
        <Button title="Confirm & Save" onPress={submitFinal} style={{ flex: 1 }} />
      </View>
    </View>
  );
}

function Row({ label, value, theme, index }: any) {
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
      <Text style={[styles.value, { color: theme.text }]} numberOfLines={2}>
        {value}
      </Text>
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
}: any) {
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

      <View style={{ flex: 1, alignItems: "flex-end" }}>
        <Text style={[styles.label, { color: theme.muted }]}>{rightLabel}</Text>
        <Text style={[styles.value, { color: theme.text }]}>{rightValue}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tableBox: {
    borderWidth: 1,
    borderRadius: 10,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  doubleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  label: {
    fontSize: 14,
  },
  value: {
    fontSize: 14,
    fontWeight: "600",
    maxWidth: "75%",
    textAlign: "left",
  },
});
