import React, { useState, useEffect } from "react";
import { Step2UpdateProps } from "../utils/types";
import { useCrudEntityData } from "../utils/usecrudentitydata";

import Step2UpdateCategory from "./update/Step2UpdateCategory";
import Step2UpdateSubcategory from "./update/Step2UpdateSubcategory";
import Step2UpdateIngredient from "./update/Step2UpdateIngredient";
import Step2UpdateAddon from "./update/Step2UpdateAddon";
import Step2UpdateItem from "./update/Step2UpdateItem";
import { ActivityIndicator, Text } from "react-native";
import Dropdown from "../../../components/dropdown";

export default function Step2Update(props: Step2UpdateProps) {
  const { entity, s, form, setForm } = props;

  const { categories, subcategories, ingredients, addons, items, loading } =
    useCrudEntityData(entity);

  const [selectedTarget, setSelectedTarget] = useState("");

  // Generate dropdown options for selecting "what to update"
  function generateUpdateOptions() {
    switch (entity) {
      case "category":
        return categories.map(c => ({ label: c.name, value: c.name }));

      case "subcategory":
        return subcategories.map(sc => ({
          label: `${sc.category} → ${sc.name}`,
          value: sc.name,
        }));

      case "ingredient":
        return ingredients.map(i => ({ label: i.name, value: i.name }));

      case "addon":
        return addons.map(a => ({ label: a.name, value: a.name }));

      case "item":
        return items.map(i => ({ label: i.name, value: i.name }));

      default:
        return [];
    }
  }

  const targetOptions = generateUpdateOptions();

  useEffect(() => {
    if (!selectedTarget) return;

    switch (entity) {
      case "category": {
        const found = categories.find(c => c.name === selectedTarget);
        if (found) setForm({ name: found.name });
        break;
      }

      case "subcategory": {
        const found = subcategories.find(sc => sc.name === selectedTarget);
        if (found) setForm({ name: found.name, category: found.category });
        break;
      }

      case "ingredient": {
        const found = ingredients.find(i => i.name === selectedTarget);
        if (found) setForm({ name: found.name });
        break;
      }

      case "addon": {
        const found = addons.find(a => a.name === selectedTarget);
        if (found) setForm({ name: found.name });
        break;
      }

      case "item": {
        const found = items.find(i => i.name === selectedTarget);
        if (found) {
          setForm({
            name: found.name,
            description: found.desc,
            cost: found.cost,
            category: found.category,
            subcategory: found.subcategory || "",
            ingredients: found.ingredients || [],
            addons: found.addons || [],
          });
        }
        break;
      }
    }
  }, [selectedTarget]);

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <>
      <Text style={s.sectionTitle}>Select {entity} to update</Text>

      <Dropdown
        selectedValue={selectedTarget}
        onValueChange={v => {
          setSelectedTarget(v);
          setForm({});
        }}
        items={targetOptions}
      />

      {!selectedTarget ? (
        <Text style={s.hint}>Select an existing {entity} above</Text>
      ) : (
        renderCorrectEditor()
      )}
    </>
  );

  function renderCorrectEditor() {
    switch (entity) {
      case "category":
        return <Step2UpdateCategory {...props} />;

      case "subcategory":
        return <Step2UpdateSubcategory {...props} />;

      case "ingredient":
        return <Step2UpdateIngredient {...props} />;

      case "addon":
        return <Step2UpdateAddon {...props} />;

      case "item":
        return <Step2UpdateItem {...props} />;

      default:
        return <Text>No entity selected</Text>;
    }
  }
}
