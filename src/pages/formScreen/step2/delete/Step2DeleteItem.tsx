import React from "react";
import { Text } from "react-native";
import Dropdown from "../../../../components/dropdown";
import { Step2DeleteProps } from "../../utils/types";
import { useCrudEntityData } from "../../utils/usecrudentitydata";

export default function Step2DeleteItem({ s, form, update }: Step2DeleteProps) {
  const { items, loading } = useCrudEntityData("item");

  if (loading) return <Text>Loading...</Text>;

  const itemItems = items.map(i => ({
    label: i.name,
    value: i.id, // delete-by-ID
  }));

  return (
    <>
      <Text style={s.sectionTitle}>Delete Item</Text>

      <Dropdown
        selectedValue={form.id}
        onValueChange={v => update("id", v)}
        items={itemItems}
      />
    </>
  );
}
