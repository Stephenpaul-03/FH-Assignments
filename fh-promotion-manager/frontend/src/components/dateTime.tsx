import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useTheme } from "../utils/usetheme";

type Props = {
  label: string;
  value: Date | null;
  mode: "date" | "time";
  onSelect: (d: Date) => void;

  isStart?: boolean;           // NEW → for time validation
  relatedValue?: Date | null;  // NEW → start time for end time validation
};

export default function DateTimeField({
  label,
  value,
  mode,
  onSelect,
  isStart,
  relatedValue,
}: Props) {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);

  // CALCULATE MIN TIME
  let minimum = undefined;

  if (mode === "time") {
    if (isStart) {
      // START TIME must be >= now
      minimum = new Date();
    } else if (relatedValue) {
      // END TIME must be >= start time + 60 minutes
      minimum = new Date(relatedValue.getTime() + 60 * 60 * 1000);
    }
  }

  return (
    <View style={{ marginBottom: 22 }}>
      <Text
        style={{
          color: theme.text,
          marginBottom: 8,
          fontSize: 15,
          fontWeight: "600",
        }}
      >
        {label}
      </Text>

      <TouchableOpacity
        onPress={() => setOpen(true)}
        style={{
          borderWidth: 1,
          borderColor: theme.border,
          backgroundColor: theme.card,
          paddingVertical: 14,
          paddingHorizontal: 12,
          borderRadius: 12,
        }}
      >
        <Text
          style={{
            color: value ? theme.text : theme.text + "55",
            fontSize: 15,
          }}
        >
          {value
            ? mode === "date"
              ? value.toLocaleDateString("en-GB")
              : value.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
            : mode === "date"
            ? "Select date"
            : "Select time"}
        </Text>
      </TouchableOpacity>

      {open && (
        <DateTimePicker
          value={value || new Date()}
          mode={mode}
          display="spinner"
          minimumDate={mode === "date" ? new Date() : minimum}
          onChange={(event, date) => {
            setOpen(false);
            if (date) onSelect(date);
          }}
        />
      )}
    </View>
  );
}
