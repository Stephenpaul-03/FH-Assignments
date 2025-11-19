import React from "react";
import { Text } from "react-native";
import CustomInput from "../../../../components/input";
import { Step2UpdateProps } from "../../utils/types";

export default function Step2UpdateIngredient({ s, form, update }: Step2UpdateProps) {
  return (
    <>
      <Text style={s.sectionTitleWithTopMargin}>Edit Ingredient</Text>

      <CustomInput
        label="Ingredient name"
        value={form.name}
        onChangeText={v => update("name", v)}
      />
    </>
  );
}
