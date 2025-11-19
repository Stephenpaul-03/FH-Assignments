import React from "react";
import { Text } from "react-native";
import Dropdown from "../../../../components/dropdown";
import CustomInput from "../../../../components/input";
import { Step2AddProps } from "../../utils/types";
import { useCrudEntityData } from "../../utils/usecrudentitydata";

export default function Step2AddSubcategory({ s, form, update }: Step2AddProps) {
  const { categories } = useCrudEntityData("subcategory");
  const catItems = categories.map(c => ({ label: c.name, value: c.name }));

  return (
    <>
      <Text style={s.sectionTitle}>Add Subcategory</Text>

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
