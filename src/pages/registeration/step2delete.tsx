import React from "react";
import { Text, View, ActivityIndicator } from "react-native";
import Dropdown from "../../components/dropdown";
import { Step2DeleteProps } from "./types";
import { useCrudEntityData } from "./usecrudentitydata";

export default function Step2Delete({
  s,
  entity,
  form,
  update,
}: Step2DeleteProps) {
  const { categories, subcategories, ingredients, addons, items, loading } =
    useCrudEntityData(entity);

  if (loading) return <ActivityIndicator size="large" />;

  // CATEGORY DROPDOWN
  const catItems = categories.map(c => ({
    label: c.name,
    value: c.name,
  }));

  // SUBCATEGORY DROPDOWN (category + sub)
  const subItems = subcategories
    .filter(sc => sc.category === form.category)
    .map(sc => ({
      label: sc.name,
      value: sc.name,
    }));

  // INGREDIENT DROPDOWN
  const ingItems = ingredients.map(i => ({
    label: i.name,
    value: i.name,
  }));

  // ADDON DROPDOWN
  const addItems = addons.map(a => ({
    label: a.name,
    value: a.name,
  }));

  // ITEM DROPDOWN (name shown, value is ID)
  const itemItems = items.map(i => ({
    label: i.name,
    value: i.id, // your API deletes items by ID
  }));

  switch (entity) {
    // --------------------------------
    // CATEGORY
    // --------------------------------
    case "category":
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

    // --------------------------------
    // SUBCATEGORY
    // --------------------------------
    case "subcategory":
      return (
        <>
          <Text style={s.sectionTitle}>Delete Subcategory</Text>

          {/* Choose parent category FIRST */}
          <Dropdown
            selectedValue={form.category}
            onValueChange={v => {
              update("category", v);
              update("name", "");
            }}
            items={catItems}
          />

          {/* Now show only matching subcategories */}
          <Dropdown
            selectedValue={form.name}
            onValueChange={v => update("name", v)}
            items={subItems}
          />
        </>
      );

    // --------------------------------
    // INGREDIENT
    // --------------------------------
    case "ingredient":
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

    // --------------------------------
    // ADDON
    // --------------------------------
    case "addon":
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

    // --------------------------------
    // ITEM (delete by ID)
    // --------------------------------
    case "item":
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

    default:
      return <Text>No entity selected</Text>;
  }
}
