import React from "react";
import { Text } from "react-native";
import Dropdown from "../../../../components/dropdown";
import { Step2DeleteProps } from "../../utils/types";
import { useCrudEntityData } from "../../utils/usecrudentitydata";

export default function Step2DeleteSubcategory({ s, form, update }: Step2DeleteProps) {
  const { categories, subcategories, loading } = useCrudEntityData("subcategory");

  if (loading) return <Text>Loading...</Text>;

  const catItems = categories.map(c => ({
    label: c.name,
    value: c.name,
  }));

  const subItems = subcategories
    .filter(sc => sc.category === form.category)
    .map(sc => ({
      label: sc.name,
      value: sc.name,
    }));

  return (
    <>
      <Text style={s.sectionTitle}>Delete Subcategory</Text>

      <Dropdown
        selectedValue={form.category}
        onValueChange={v => {
          update("category", v);
          update("name", "");
        }}
        items={catItems}
      />

      <Dropdown
        selectedValue={form.name}
        onValueChange={v => update("name", v)}
        items={subItems}
      />
    </>
  );
}
