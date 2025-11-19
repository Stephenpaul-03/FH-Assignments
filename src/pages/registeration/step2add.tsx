import React, { useState } from "react";
import {
  Text,
  ActivityIndicator,
  View,
  Modal,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import CustomInput from "../../components/input";
import Dropdown from "../../components/dropdown";
import Pill from "../../components/pills";
import { Step2AddProps } from "./types";
import { useCrudEntityData } from "./usecrudentitydata";

export default function Step2Add({ s, entity, form, update }: Step2AddProps) {
  const {
    categories,
    subcategories,
    ingredients,
    addons,
    loading,
  } = useCrudEntityData(entity);

  const [ingModalVisible, setIngModalVisible] = useState(false);
  const [addonModalVisible, setAddonModalVisible] = useState(false);

  if (loading) return <ActivityIndicator size="large" />;

  const catItems = categories.map(c => ({ label: c.name, value: c.name }));
  const subItems = subcategories.map(sc => ({ label: sc.name, value: sc.name }));

  const filteredSub = subcategories
    .filter(sc => sc.category === form.category)
    .map(sc => ({ label: sc.name, value: sc.name }));

  const ingredientOptions = ingredients.map(i => i.name);
  const addonOptions = addons.map(a => a.name);

  switch (entity) {
    // --------------------------------
    // CATEGORY
    // --------------------------------
    case "category":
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

    // --------------------------------
    // SUBCATEGORY
    // --------------------------------
    case "subcategory":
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

    // --------------------------------
    // INGREDIENT
    // --------------------------------
    case "ingredient":
      return (
        <>
          <Text style={s.sectionTitle}>Add Ingredient</Text>

          <CustomInput
            label="Ingredient name"
            value={form.name}
            onChangeText={v => update("name", v)}
          />
        </>
      );

    // --------------------------------
    // ADDON
    // --------------------------------
    case "addon":
      return (
        <>
          <Text style={s.sectionTitle}>Add Addon</Text>

          <CustomInput
            label="Addon name"
            value={form.name}
            onChangeText={v => update("name", v)}
          />
        </>
      );

    // --------------------------------
    // ITEM (THIS IS WHERE MULTI-SELECT HAPPENS)
    // --------------------------------
    case "item":
      return (
        <>
          <Text style={s.sectionTitle}>Add Item</Text>

          <CustomInput
            label="Item name"
            value={form.name}
            onChangeText={v => update("name", v)}
          />

          <CustomInput
            label="Description"
            value={form.description}
            onChangeText={v => update("description", v)}
          />

          <CustomInput
            label="Cost"
            value={String(form.cost || "")}
            keyboardType="numeric"
            onChangeText={v => update("cost", Number(v))}
          />

          <Dropdown
            selectedValue={form.category}
            onValueChange={v => {
              update("category", v);
              update("subcategory", "");
            }}
            items={catItems}
          />

          <Dropdown
            selectedValue={form.subcategory}
            onValueChange={v => update("subcategory", v)}
            items={[{ label: "None", value: "" }, ...filteredSub]}
          />

          {/* INGREDIENTS MULTI-SELECT */}
          <Text style={s.sectionTitleWithTopMargin}>Ingredients</Text>

          <View style={s.pillGroup}>
            {Array.isArray(form.ingredients) &&
              form.ingredients.map((ing: string) => (
                <Pill
                  key={ing}
                  label={ing}
                  selected={true}
                  onPress={() =>
                    update(
                      "ingredients",
                      form.ingredients.filter((x: string) => x !== ing)
                    )
                  }
                />
              ))}
          </View>

          <TouchableOpacity onPress={() => setIngModalVisible(true)}>
            <Text style={s.button}>Select Ingredients</Text>
          </TouchableOpacity>

          {/* INGREDIENT MODAL */}
          <Modal visible={ingModalVisible} animationType="slide">
            <View style={s.modalContainer}>
              <Text style={s.modalTitle}>Select Ingredients</Text>

              <ScrollView contentContainerStyle={s.pillGroup}>
                {ingredientOptions.map(name => (
                  <Pill
                    key={name}
                    label={name}
                    selected={form.ingredients?.includes(name)}
                    onPress={() => {
                      const prev = form.ingredients ?? [];
                      if (prev.includes(name)) {
                        update("ingredients", prev.filter((x: any) => x !== name));
                      } else {
                        update("ingredients", [...prev, name]);
                      }
                    }}
                  />
                ))}
              </ScrollView>

              <TouchableOpacity onPress={() => setIngModalVisible(false)}>
                <Text style={s.button}>Done</Text>
              </TouchableOpacity>
            </View>
          </Modal>

          {/* ADDONS MULTI-SELECT */}
          <Text style={s.sectionTitleWithTopMargin}>Addons</Text>

          <View style={s.pillGroup}>
            {Array.isArray(form.addons) &&
              form.addons.map((ad: string) => (
                <Pill
                  key={ad}
                  label={ad}
                  selected={true}
                  onPress={() =>
                    update(
                      "addons",
                      form.addons.filter((x: string) => x !== ad)
                    )
                  }
                />
              ))}
          </View>

          <TouchableOpacity onPress={() => setAddonModalVisible(true)}>
            <Text style={s.button}>Select Addons</Text>
          </TouchableOpacity>

          {/* ADDON MODAL */}
          <Modal visible={addonModalVisible} animationType="slide">
            <View style={s.modalContainer}>
              <Text style={s.modalTitle}>Select Addons</Text>

              <ScrollView contentContainerStyle={s.pillGroup}>
                {addonOptions.map(name => (
                  <Pill
                    key={name}
                    label={name}
                    selected={form.addons?.includes(name)}
                    onPress={() => {
                      const prev = form.addons ?? [];
                      if (prev.includes(name)) {
                        update("addons", prev.filter((x: any) => x !== name));
                      } else {
                        update("addons", [...prev, name]);
                      }
                    }}
                  />
                ))}
              </ScrollView>

              <TouchableOpacity onPress={() => setAddonModalVisible(false)}>
                <Text style={s.button}>Done</Text>
              </TouchableOpacity>
            </View>
          </Modal>
        </>
      );

    // --------------------------------
    // DEFAULT
    // --------------------------------
    default:
      return <Text>No entity selected</Text>;
  }
}
