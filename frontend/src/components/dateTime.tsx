import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useTheme } from "../utils/usetheme";

type Props = {
  label: string;
  value: Date | null;
  mode: "date" | "time";
  onSelect: (d: Date) => void;
}

export default function DateTimeField({ label, value, mode, onSelect }: Props) {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);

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
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text
          style={{
            color: value
              ? theme.text
              : theme.text ?? theme.text + "88",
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
          minimumDate={mode === "date" ? new Date() : undefined}
          onChange={(e, d) => {
            setOpen(false);
            if (d) onSelect(d);
          }}
        />
      )}
    </View>
  );
}
