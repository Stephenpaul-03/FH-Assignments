import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Modal from "../components/modal";
import { useTheme } from "../utils/usetheme";
import { Percent, IndianRupee, Gift } from "lucide-react-native";

export default function ValueTypeModal({
  visible,
  onClose,
  onSelect,
}: {
  visible: boolean;
  onClose: () => void;
  onSelect: (value: string) => void;
}) {
  const { theme, isDark } = useTheme();

  const options = [
    {
      key: "percentage",
      label: "Percentage",
      Icon: Percent,
      example: "e.g., 10% off",
    },
    {
      key: "flat",
      label: "Flat Amount",
      Icon: IndianRupee,
      example: "e.g., ₹50 off",
    },
    {
      key: "item",
      label: "Free Item",
      Icon: Gift,
      example: "e.g., Buy 1 Get 1",
    },
  ];

  const [selected, setSelected] = useState<string | null>(null);

  const handleApply = () => {
    if (!selected) return;
    onSelect(selected);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      onClose={onClose}
      boxStyle={{
        padding: 0,
        width: "90%",
        maxWidth: 400,
        borderRadius: 20,
        overflow: "hidden",
        backgroundColor: theme.card,
      }}
    >
      <View
        style={{
          padding: 20,
          alignItems: "center",
          borderBottomWidth: 1,
          borderColor: theme.border,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: theme.text,
          }}
        >
          Choose Value Type
        </Text>
      </View>

      <View style={{ padding: 12 }}>
        {options.map(({ key, label, Icon, example }) => {
          const isSelected = selected === key;
          const bg = isSelected ? theme.accent + "20" : theme.background;
          const border = isSelected ? theme.accent : theme.border;
          const iconBg = isSelected ? theme.accent : theme.border;
          const iconColor = isSelected ? "#fff" : theme.text;

          return (
            <TouchableOpacity
              key={key}
              onPress={() => setSelected(key)}
              activeOpacity={0.7}
              style={{
                marginVertical: 6,
                padding: 18,
                borderRadius: 12,
                backgroundColor: bg,
                borderWidth: 2,
                borderColor: border,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              {/* Icon Container */}
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: iconBg,
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 14,
                }}
              >
                <Icon size={22} color={iconColor} strokeWidth={2.4} />
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 17,
                    fontWeight: "600",
                    color: theme.text,
                    marginBottom: 3,
                  }}
                >
                  {label}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: theme.muted,
                  }}
                >
                  {example}
                </Text>
              </View>
              {isSelected && (
                <View
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 12,
                    backgroundColor: theme.accent,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text
                    style={{
                      color: "#fff",
                      fontSize: 14,
                      fontWeight: "700",
                    }}
                  >
                    ✓
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
      <View
        style={{
          padding: 12,
          paddingTop: 6,
          flexDirection: "row",
          gap: 10,
        }}
      >
        <TouchableOpacity
          onPress={onClose}
          style={{
            flex: 1,
            padding: 14,
            alignItems: "center",
            borderRadius: 10,
            borderWidth: 1,
            borderColor: theme.border,
            backgroundColor: theme.background,
          }}
        >
          <Text style={{ fontSize: 16, color: theme.text, fontWeight: "600" }}>
            Cancel
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          disabled={!selected}
          onPress={handleApply}
          style={{
            flex: 1,
            padding: 14,
            alignItems: "center",
            borderRadius: 10,
            backgroundColor: selected ? theme.accent : theme.border,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              color: selected ? theme.buttonText : theme.muted,
              fontWeight: "700",
            }}
          >
            Apply
          </Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}
