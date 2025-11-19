import React from "react";
import { Text } from "react-native";
import Dropdown from "../../../../components/dropdown";
import CustomInput from "../../../../components/input";
import { Step2UpdateProps } from "../../utils/types";

export default function Step2UpdateSubcategory({
  s,
  form,
  update,
  categories,
  subcategories,
}: Step2UpdateProps) {
  const catItems = categories.map(c => ({ label: c.name, value: c.name }));

  return (
    <>
      <Text style={s.sectionTitleWithTopMargin}>Edit Subcategory</Text>

      <Dropdown
        selectedValue={form.category}
        onValueChange={v => update("category", v)}
        items={catItems}
      />

      <CustomInput
        label="Subcategory name"
        value={form.name}
        onChangeText={v => update("name", v)}
      />
    </>
  );
}
