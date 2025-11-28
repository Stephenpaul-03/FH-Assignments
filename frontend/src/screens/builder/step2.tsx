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
}

export default function Step2Value({ form, onChange, next, back }: Props) {
  const { theme } = useTheme();
  const [dropdownVisible, setDropdownVisible] = React.useState(false);

  const clearAll = () => {
    onChange("valueType", "percentage");
    onChange("value", "");
    onChange("minCost", "");
    onChange("usageLimit", "");
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: "space-between" }}>

      {/* MAIN CENTERED CONTENT */}
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>

        {/* Question */}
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

        {/* VALUE TYPE */}
        <View style={{ width: "100%", marginBottom: 24 }}>
          <Text
            style={{
              color: theme.text,
              marginBottom: 10,
              fontWeight: "600",
              fontSize: 15,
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

        {/* VALUE */}
        <View style={{ width: "100%", marginBottom: 24 }}>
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

        {/* MINIMUM COST */}
        <View style={{ width: "100%", marginBottom: 24 }}>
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

        {/* USAGE LIMIT */}
        <View style={{ width: "100%", marginBottom: 20 }}>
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

        {/* CLEAR ALL TEXT */}
        <TouchableOpacity onPress={clearAll} style={{ marginTop: 10 }}>
          <Text
            style={{
              color: theme.accent,
              fontSize: 14,
              fontWeight: "600",
              textDecorationLine: "underline",
            }}
          >
            Clear All
          </Text>
        </TouchableOpacity>

      </View>

      {/* BOTTOM BUTTONS */}
      <View style={{ flexDirection: "row", gap: 12, marginBottom: 10 }}>
        <Button
          title="Back"
          onPress={back}
          style={{
            flex: 1,
            backgroundColor: theme.card,
            borderWidth: 1,
            borderColor: theme.border,
          }}
        />
        <Button title="Next" onPress={next} style={{ flex: 1 }} />
      </View>

      {/* VALUE TYPE MODAL */}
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
