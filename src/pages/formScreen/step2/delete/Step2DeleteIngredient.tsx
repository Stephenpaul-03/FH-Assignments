import React from "react";
import { Text } from "react-native";
import Dropdown from "../../../../components/dropdown";
import { Step2DeleteProps } from "../../utils/types";
import { useCrudEntityData } from "../../utils/usecrudentitydata";

export default function Step2DeleteIngredient({ s, form, update }: Step2DeleteProps) {
  const { ingredients, loading } = useCrudEntityData("ingredient");

  if (loading) return <Text>Loading...</Text>;

  const ingItems = ingredients.map(i => ({
    label: i.name,
    value: i.name,
  }));

  return (
    <>
      <Text style={s.sectionTitle}>Delete Ingredient</Text>

      <Dropdown
        selectedValue={form.name}
        onValueChange={v => update("name", v)}
        items={ingItems}
      />
    </>
  );
}
