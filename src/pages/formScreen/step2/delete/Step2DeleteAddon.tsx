import React from "react";
import { Text } from "react-native";
import Dropdown from "../../../../components/dropdown";
import { Step2DeleteProps } from "../../utils/types";
import { useCrudEntityData } from "../../utils/usecrudentitydata";

export default function Step2DeleteAddon({ s, form, update }: Step2DeleteProps) {
  const { addons, loading } = useCrudEntityData("addon");

  if (loading) return <Text>Loading...</Text>;

  const addItems = addons.map(a => ({
    label: a.name,
    value: a.name,
  }));

  return (
    <>
      <Text style={s.sectionTitle}>Delete Addon</Text>

      <Dropdown
        selectedValue={form.name}
        onValueChange={v => update("name", v)}
        items={addItems}
      />
    </>
  );
}
