import React from "react";
import { Text } from "react-native";
import Dropdown from "../../../../components/dropdown";
import { Step2DeleteProps } from "../../utils/types";
import { useCrudEntityData } from "../../utils/usecrudentitydata";

export default function Step2DeleteCategory({ s, form, update }: Step2DeleteProps) {
  const { categories, loading } = useCrudEntityData("category");

  if (loading) return <Text>Loading...</Text>;

  const catItems = categories.map(c => ({
    label: c.name,
    value: c.name,
  }));

  return (
    <>
      <Text style={s.sectionTitle}>Delete Category</Text>

      <Dropdown
        selectedValue={form.name}
        onValueChange={v => update("name", v)}
        items={catItems}
      />
    </>
  );
}
