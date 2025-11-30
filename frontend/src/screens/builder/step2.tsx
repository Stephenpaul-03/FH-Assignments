import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useTheme } from "../../utils/usetheme";
import InputField from "../../components/input";
import ValueTypeModal from "../../components/valueTypeModal";
import Button from "../../components/button";
import type { FormKeys } from "../../utils/zodSchema";

type Props = {
  form: any;
  onChange: (k: string | FormKeys, v: any) => void;
  next: () => void;
  back: () => void;
  onClear?: () => void; 
};

export default function Step2Value({ form, onChange, next, back, onClear }: Props) {
  const { theme } = useTheme();
  const [dropdownVisible, setDropdownVisible] = React.useState(false);

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 16,
        justifyContent: "space-between",
      }}
    >
      <View style={{ flex: 1 }}>
        <Text
          style={{
            color: theme.text,
            fontSize: 18,
            marginBottom: 20,
            fontWeight: "700",
            textAlign: "center",
          }}
        >
          How much is this promotion worth?
        </Text>

        <View style={{ width: "100%", marginBottom: 22 }}>
          <Text
            style={{
              color: theme.text,
              marginBottom: 10,
              fontWeight: "600",
              fontSize: 16,
            }}
          >
            Value Type *
          </Text>

          <Button
            title={
              form.valueType === "percentage"
                ? "Percentage (%)"
                : form.valueType === "flat"
                ? "Flat Amount (₹)"
                : "Free Item"
            }
            onPress={() => setDropdownVisible(true)}
            style={{
              backgroundColor: theme.card,
              borderWidth: 1,
              borderColor: theme.border,
            }}
          />
        </View>

        <View style={{ width: "100%", marginBottom: 22 }}>
          <Text
            style={{
              color: theme.text,
              fontSize: 16,
              fontWeight: "600",
              marginBottom: 10,
            }}
          >
            Describe the value or item given as part of this promotion.
          </Text>

          <InputField
            label="Value / Item Detail"
            field="value"
            value={form.value}
            onChange={onChange}
          />
        </View>

        <View style={{ width: "100%", marginBottom: 22 }}>
          <Text
            style={{
              color: theme.text,
              fontSize: 16,
              fontWeight: "600",
              marginBottom: 10,
            }}
          >
            Minimum order amount required:
          </Text>

          <InputField
            label="Minimum Cost (₹)"
            field="minCost"
            keyboardType="numeric"
            value={form.minCost}
            onChange={onChange}
          />
        </View>

        <View style={{ width: "100%", marginBottom: 10 }}>
          <Text
            style={{
              color: theme.text,
              fontSize: 16,
              fontWeight: "600",
              marginBottom: 10,
            }}
          >
            Maximum number of times customers can use this:
          </Text>

          <InputField
            label="Usage Limit"
            field="usageLimit"
            keyboardType="numeric"
            value={form.usageLimit}
            onChange={onChange}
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
        <Button title="Next Step" onPress={next} style={{ flex: 1 }} />
      </View>

      <ValueTypeModal
        visible={dropdownVisible}
        onClose={() => setDropdownVisible(false)}
        onSelect={(value) => {
          onChange("valueType", value);
          setDropdownVisible(false);
        }}
      />
    </View>
  );
}
