import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { SafeAreaView } from "react-native-safe-area-context";

import Button from "../../components/button";
import Modal from "../../components/modal";
import InputField from "../../components/input";
import ValueTypeModal from "../../components/valueTypeModal";
import { builderSchema, FormKeys } from "../../utils/zodSchema";
import { ZodError } from "zod";
import { useRoute } from "@react-navigation/native";
import type { RouteProp } from "@react-navigation/native";
import type { Promotion } from "../../types/types";
import type { RootStackParamList } from "../../../App"; // adjust path
import { useUpdatePromotionMutation } from "../../api/client";
import { useTheme } from "../../utils/usetheme";
import { useCreatePromotionMutation } from "../../api/client";
import type { CreatePromotionInput, PromoType } from "../../types/types";

export default function BuilderScreen() {
  const { theme } = useTheme();

  // API
  const [createPromotion, { isLoading }] = useCreatePromotionMutation();

  // PROMO TYPE
  const [promoType, setPromoType] = useState<"discount" | "coupon">("discount");

  // MODALS
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [showPicker, setShowPicker] = useState<
    null | { key: FormKeys; mode: "date" | "time" }
  >(null);

  // FORM STATE
  const [form, setForm] = useState<Record<FormKeys, any>>({
    name: "",
    description: "",
    valueType: "percentage",
    value: "",
    minCost: "",
    usageLimit: "",
    startDate: null,
    startTime: null,
    endDate: null,
    endTime: null,
    couponCode: "",
  });

  // ERRORS
  const [errors, setErrors] = useState<Partial<Record<FormKeys, string>>>({});

  // AUTO GENERATE COUPON CODE WHEN SWITCHING TYPE
  useEffect(() => {
    if (promoType === "coupon") {
      regenerateCode();
    }
  }, [promoType]);

  const regenerateCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setForm((p) => ({ ...p, couponCode: code }));
  };

const validateField = (key: FormKeys, value: any) => {
  try {
    builderSchema.shape[key].parse(value);
    setErrors((e) => ({ ...e, [key]: "" }));
  } catch (error) {
    const err = error as ZodError;
    const msg = err.errors?.[0]?.message ?? "Invalid";
    setErrors((e) => ({ ...e, [key]: msg }));
  }
};

const handleChange = (key: string, value: any) => {
  if ((builderSchema.shape as any)[key]) {
    setForm((p) => ({ ...p, [key]: value }));
    validateField(key as FormKeys, value);
  }
};


  // --- VALUE TYPE MAPPER UI → BACKEND ---
  const mapValueType = (v: string): PromoType =>
    v === "flat" ? "fixed" : (v as PromoType);

  // --- CODE GENERATOR FOR DISCOUNT PROMOS ---
  const getCode = () => {
    if (promoType === "coupon") return form.couponCode;
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  // --- BUILD PAYLOAD FOR API ---
  const buildPayload = (): CreatePromotionInput => {
    const start = new Date(
      `${form.startDate.toDateString()} ${form.startTime.toTimeString()}`
    );

    const end =
      form.endDate && form.endTime
        ? new Date(
            `${form.endDate.toDateString()} ${form.endTime.toTimeString()}`
          )
        : start;

    return {
      code: getCode(),
      title: form.name,
      description: form.description || null,
      type: mapValueType(form.valueType),
      value: form.value,
      start_datetime: start.toISOString(),
      end_datetime: end.toISOString(),
      status: "active",
      usage_limit: Number(form.usageLimit) || null,
      usage_count: 0,
      min_order_value: Number(form.minCost) || null,
    };
  };

  // --- CONFIRM BUTTON (BEFORE API CALL) ---
  const confirmSave = () => {
    try {
      builderSchema.parse(form);
      setConfirmVisible(true);
    } catch (err: any) {
      const fieldErrors: any = {};
      err.errors.forEach((e: any) => (fieldErrors[e.path[0]] = e.message));
      setErrors(fieldErrors);
    }
  };

  // --- FINAL API CALL ---
  const saveToDB = async () => {
  try {
    const payload = buildPayload();

    if (editingPromo) {
      await updatePromotion({ id: editingPromo.id, data: payload }).unwrap();
    } else {
      await createPromotion(payload).unwrap();
    }

    setConfirmVisible(false);
  } catch (err) {
    console.log("Failed:", err);
  }
};


  // --- DATE/TIME PICKER ---
  const openPicker = (key: FormKeys, mode: "date" | "time") => {
    setShowPicker({ key, mode });
  };

  const handlePickerChange = (e: any, selected?: Date) => {
    if (!selected) {
      setShowPicker(null);
      return;
    }
    handleChange(showPicker!.key, selected);
    setShowPicker(null);
  };
const [updatePromotion] = useUpdatePromotionMutation();

  const route = useRoute<RouteProp<RootStackParamList, "Builder">>();
const editingPromo: Promotion | undefined = route.params?.promo;

useEffect(() => {
  if (editingPromo) {
    setPromoType(editingPromo.code ? "coupon" : "discount");

    setForm({
      name: editingPromo.title,
      description: editingPromo.description ?? "",
      valueType:
        editingPromo.type === "fixed"
          ? "flat"
          : editingPromo.type === "percentage"
          ? "percentage"
          : "item",
      value: editingPromo.value,
      minCost: editingPromo.min_order_value?.toString() ?? "",
      usageLimit: editingPromo.usage_limit?.toString() ?? "",
      startDate: new Date(editingPromo.start_datetime),
      startTime: new Date(editingPromo.start_datetime),
      endDate: new Date(editingPromo.end_datetime),
      endTime: new Date(editingPromo.end_datetime),
      couponCode: editingPromo.code,
    });
  }
}, [editingPromo]);


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20, paddingBottom: 200 }}
      >
        <Text
          style={{
            fontSize: 22,
            fontWeight: "700",
            marginBottom: 10,
            color: theme.text,
          }}
        >
          Create New Promotion
        </Text>

        {/* PROMO TYPE TOGGLE */}
        <View style={{ flexDirection: "row", gap: 10, marginBottom: 10 }}>
          {["discount", "coupon"].map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => setPromoType(t as any)}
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

        {/* FORM INPUTS */}
        <InputField
          label="Name (required)"
          field="name"
          value={form.name}
          error={errors.name}
          onChange={handleChange}
        />

        <InputField
          label="Description"
          field="description"
          value={form.description}
          error={errors.description}
          onChange={handleChange}
        />

        {/* VALUE TYPE DROPDOWN */}
        <View style={{ marginTop: 18 }}>
          <Text
            style={{
              fontSize: 15,
              fontWeight: "600",
              marginBottom: 6,
              color: theme.text,
            }}
          >
            Value Type *
          </Text>

          <TouchableOpacity
            style={{
              borderWidth: 1,
              borderColor: theme.border,
              padding: 12,
              borderRadius: 10,
              justifyContent: "center",
            }}
            onPress={() => setDropdownVisible(true)}
          >
            <Text style={{ color: theme.text }}>
              {form.valueType === "percentage"
                ? "Percentage (%)"
                : form.valueType === "flat"
                ? "Flat Amount (₹)"
                : "Free Item"}
            </Text>
          </TouchableOpacity>
        </View>

        <InputField
          label="Value/Item Detail *"
          field="value"
          value={form.value}
          error={errors.value}
          onChange={handleChange}
        />

        {/* COST + USAGE LIMIT ROW */}
        <View style={{ flexDirection: "row", gap: 12 }}>
          <View style={{ flex: 1 }}>
            <InputField
              label="Minimum Cost *"
              field="minCost"
              value={form.minCost}
              error={errors.minCost}
              keyboardType="numeric"
              onChange={handleChange}
            />
          </View>

          <View style={{ flex: 1 }}>
            <InputField
              label="Usage Limit *"
              field="usageLimit"
              value={form.usageLimit}
              error={errors.usageLimit}
              keyboardType="numeric"
              onChange={handleChange}
            />
          </View>
        </View>

        {/* COUPON CODE */}
        {promoType === "coupon" && (
          <View style={{ marginTop: 18 }}>
            <Text
              style={{
                fontSize: 15,
                fontWeight: "600",
                marginBottom: 6,
                color: theme.text,
              }}
            >
              Coupon Code *
            </Text>

            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View style={{ flex: 1 }}>
                <InputField
                  label=""
                  field="couponCode"
                  value={form.couponCode}
                  error={errors.couponCode}
                  onChange={() => {}}
                />
              </View>

              <TouchableOpacity
                onPress={regenerateCode}
                style={{
                  width: 44,
                  height: 44,
                  marginLeft: 8,
                  backgroundColor: theme.card,
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: theme.border,
                }}
              >
                <Text style={{ color: theme.text, fontSize: 18 }}>↻</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* DATE ROW */}
        <View style={{ flexDirection: "row", gap: 12, marginTop: 20 }}>
          <TouchableOpacity
            onPress={() => openPicker("startDate", "date")}
            style={{
              flex: 1,
              borderWidth: 1,
              borderColor: theme.border,
              padding: 12,
              borderRadius: 10,
            }}
          >
            <Text style={{ color: theme.text }}>
              {form.startDate
                ? form.startDate.toLocaleDateString("en-GB")
                : "Start Date"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => openPicker("endDate", "date")}
            style={{
              flex: 1,
              borderWidth: 1,
              borderColor: theme.border,
              padding: 12,
              borderRadius: 10,
            }}
          >
            <Text style={{ color: theme.text }}>
              {form.endDate
                ? form.endDate.toLocaleDateString("en-GB")
                : "End Date"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* TIME ROW */}
        <View style={{ flexDirection: "row", gap: 12, marginTop: 20 }}>
          <TouchableOpacity
            onPress={() => openPicker("startTime", "time")}
            style={{
              flex: 1,
              borderWidth: 1,
              borderColor: theme.border,
              padding: 12,
              borderRadius: 10,
            }}
          >
            <Text style={{ color: theme.text }}>
              {form.startTime
                ? form.startTime.toLocaleTimeString("en-GB", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "Start Time"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => openPicker("endTime", "time")}
            style={{
              flex: 1,
              borderWidth: 1,
              borderColor: theme.border,
              padding: 12,
              borderRadius: 10,
            }}
          >
            <Text style={{ color: theme.text }}>
              {form.endTime
                ? form.endTime.toLocaleTimeString("en-GB", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "End Time"}
            </Text>
          </TouchableOpacity>
        </View>

        <Button title={isLoading ? "Saving..." : "Save Promotion"} onPress={confirmSave} />
      </ScrollView>

      {/* DATETIME PICKER */}
      {showPicker && (
        <DateTimePicker
          value={new Date()}
          mode={showPicker.mode}
          onChange={handlePickerChange}
        />
      )}

      {/* VALUE TYPE DROPDOWN */}
      <ValueTypeModal
        visible={dropdownVisible}
        onClose={() => setDropdownVisible(false)}
        onSelect={(value) => handleChange("valueType", value)}
      />

      {/* CONFIRM MODAL */}
      <Modal visible={confirmVisible} onClose={() => setConfirmVisible(false)}>
        <Text style={{ color: theme.text, fontSize: 18, fontWeight: "700" }}>
          Confirm Promotion
        </Text>

        <Text style={{ marginTop: 10, color: theme.text }}>Name: {form.name}</Text>
        <Text style={{ color: theme.text }}>Description: {form.description}</Text>
        <Text style={{ color: theme.text }}>
          Value: {form.value} ({form.valueType})
        </Text>
        <Text style={{ color: theme.text }}>Min Cost: {form.minCost}</Text>
        <Text style={{ color: theme.text }}>Usage Limit: {form.usageLimit}</Text>

        {promoType === "coupon" && (
          <Text style={{ color: theme.text }}>Coupon Code: {form.couponCode}</Text>
        )}

        <Button title="Confirm" onPress={saveToDB} />

        <Button
          title="Cancel"
          onPress={() => setConfirmVisible(false)}
          style={{
            backgroundColor: theme.card,
            borderWidth: 1,
            borderColor: theme.border,
          }}
        />
      </Modal>
    </SafeAreaView>
  );
}
