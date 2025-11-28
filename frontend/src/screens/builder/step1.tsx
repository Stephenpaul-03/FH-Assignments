import React, { useRef, useEffect } from "react";
import { View, Text, TouchableOpacity, Animated } from "react-native";
import { useTheme } from "../../utils/usetheme";
import InputField from "../../components/input";
import Button from "../../components/button";
import type { FormKeys } from "../../utils/zodSchema";

type Props = {
  form: any;
  onChange: (k: string | FormKeys, v: any) => void;
  next: () => void;
  back: () => void;
  errorMessage?: string;
}

export default function Step1Basic({ form, onChange, next, back, errorMessage }: Props) {
  const { theme } = useTheme();
  const promoType = form.promoType ?? "discount";
  const couponOpacity = useRef(new Animated.Value(0)).current;
  const tooltipOpacity = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (promoType === "coupon") {
      couponOpacity.setValue(0);
      Animated.timing(couponOpacity, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();
    } else {
      couponOpacity.setValue(0);
    }
  }, [promoType]);

  useEffect(() => {
    if (!errorMessage) return;

    tooltipOpacity.setValue(0);
    Animated.timing(tooltipOpacity, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [errorMessage]);

  const clearAll = () => {
    onChange("name", "");
    onChange("description", "");
    onChange("couponCode", "");
    onChange("promoType", "discount");
  };

  return (
    <View style={{ flex: 1, justifyContent: "space-between", paddingHorizontal: 24 }}>
      {errorMessage && (
        <Animated.View
          style={{
            opacity: tooltipOpacity,
            backgroundColor: theme.accent,
            padding: 10,
            borderRadius: 8,
            marginBottom: 10,
          }}
        >
          <Text style={{ color: theme.buttonText, fontSize: 14, fontWeight: "600" }}>
            {errorMessage}
          </Text>
        </Animated.View>
      )}
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text
          style={{
            color: theme.text,
            fontSize: 18,
            marginBottom: 20,
            fontWeight: "700",
            textAlign: "center",
          }}
        >
          What kind of promotion are we creating?
        </Text>
        <View style={{ flexDirection: "row", gap: 10, marginBottom: 30 }}>
          {["discount", "coupon"].map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => {
                onChange("promoType", t);
                if (t === "discount") onChange("couponCode", "");
              }}
              style={{
                flex: 1,
                paddingVertical: 14,
                borderRadius: 10,
                borderWidth: 1,
                borderColor: theme.border,
                alignItems: "center",
                backgroundColor: promoType === t ? theme.accent : theme.card,
              }}
            >
              <Text
                style={{
                  color: promoType === t ? theme.buttonText : theme.text,
                  fontWeight: "600",
                }}
              >
                {t === "discount" ? "Discount" : "Coupon"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ width: "100%", marginBottom: 22 }}>
          <Text style={{ color: theme.text, fontSize: 16, marginBottom: 10, fontWeight: "600" }}>
            What do you want your promotion campaign to be called?
          </Text>
          <InputField label="Name (required)" field="name" value={form.name} onChange={onChange} />
        </View>

        <View style={{ width: "100%", marginBottom: 22 }}>
          <Text style={{ color: theme.text, fontSize: 16, marginBottom: 10, fontWeight: "600" }}>
            Give a short description of this promotion.
          </Text>
          <InputField label="Description" field="description" value={form.description} onChange={onChange} />
        </View>
        {promoType === "coupon" && (
          <Animated.View
            style={{
              opacity: couponOpacity,
              width: "100%",
              marginBottom: 22,
            }}
          >
            <Text style={{ color: theme.text, fontSize: 16, marginBottom: 10, fontWeight: "600" }}>
              What should the coupon code be?
            </Text>
            <InputField
              label="Coupon Code"
              field="couponCode"
              value={form.couponCode}
              onChange={onChange}
            />
          </Animated.View>
        )}
        <TouchableOpacity onPress={clearAll} style={{ marginTop: 20 }}>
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
    </View>
  );
}
