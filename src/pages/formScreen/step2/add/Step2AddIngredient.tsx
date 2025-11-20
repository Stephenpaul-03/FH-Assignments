import React from "react";
import { Text } from "react-native";
import CustomInput from "../../../../components/input";
import { Step2AddProps } from "../../utils/types";

export default function Step2AddIngredient({ s, form, update }: Step2AddProps) {
  return (
    <>
      <Text style={s.sectionTitle}>Add Ingredient</Text>

      <CustomInput
        label="Ingredient name"
        value={form.name}
        onChangeText={v => update("name", v)}
      />
    </>
  );
}
