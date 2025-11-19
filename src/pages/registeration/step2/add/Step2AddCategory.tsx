import React from "react";
import { Text } from "react-native";
import CustomInput from "../../../../components/input";
import { Step2AddProps } from "../../utils/types";

export default function Step2AddCategory({ s, form, update }: Step2AddProps) {
  return (
    <>
      <Text style={s.sectionTitle}>Add Category</Text>

      <CustomInput
        label="Category name"
        value={form.name}
        onChangeText={v => update("name", v)}
      />
    </>
  );
}
