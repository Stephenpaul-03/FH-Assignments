import React, { useState } from "react";
import { View, Text, Modal, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

import CustomInput from "../../../../components/input";
import Dropdown from "../../../../components/dropdown";
import Pill from "../../../../components/pills";
import Button from "../../../../components/button";

import { Step2AddProps } from "../../utils/types";
import { useCrudEntityData } from "../../utils/usecrudentitydata";
import { useTheme } from "../../../../utils/usetheme";

export default function Step2AddItem({ s, form, update }: Step2AddProps) {
  const { theme } = useTheme();

  const { categories, subcategories, ingredients, addons, loading } =
    useCrudEntityData("item");

  const [showIngModal, setShowIngModal] = useState(false);
  const [showAddonModal, setShowAddonModal] = useState(false);

  if (loading) return <Text style={{ color: theme.text }}>Loading...</Text>;

  const categoryItems = categories.map(c => ({
    label: c.name,
    value: c.name,
  }));

  const filteredSubcategories = subcategories
    .filter(sc => sc.category === form.category)
    .map(sc => ({ label: sc.name, value: sc.name }));

  const ingredientNames = ingredients.map(i => i.name);
  const addonNames = addons.map(a => a.name);

  return (
    <>
      <Text style={[s.sectionTitle, { color: theme.text }]}>Add Item</Text>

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
        items={categoryItems}
      />

      <Dropdown
        selectedValue={form.subcategory}
        onValueChange={v => update("subcategory", v)}
        items={[{ label: "None", value: "" }, ...filteredSubcategories]}
      />

      {/* INGREDIENTS */}
      <Text style={[s.sectionTitleWithTopMargin, { color: theme.text }]}>
        Ingredients
      </Text>

      <View style={styles.chipRow}>
        {form.ingredients?.map((ing:string) => (
          <Pill
            key={ing}
            label={ing}
            selected
            onPress={() =>
              update(
                "ingredients",
                form.ingredients.filter((x:any) => x !== ing)
              )
            }
            style={styles.chip}
          />
        ))}
      </View>

      <TouchableOpacity onPress={() => setShowIngModal(true)}>
        <Text style={[styles.modalTrigger, { color: theme.accent }]}>
          Select Ingredients
        </Text>
      </TouchableOpacity>

      {/* INGREDIENT MODAL */}
      <Modal visible={showIngModal} animationType="slide">
        <View style={[styles.modalContainer, { backgroundColor: theme.background }]}>
          <Text style={[styles.modalTitle, { color: theme.text }]}>
            Select Ingredients
          </Text>

          <ScrollView contentContainerStyle={styles.chipRow}>
            {ingredientNames.map(name => (
              <Pill
                key={name}
                label={name}
                selected={form.ingredients?.includes(name)}
                onPress={() => {
                  const prev = form.ingredients ?? [];
                  update(
                    "ingredients",
                    prev.includes(name)
                      ? prev.filter((x: any) => x !== name)
                      : [...prev, name]
                  );
                }}
                style={styles.chip}
              />
            ))}
          </ScrollView>

          <Button title="Done" onPress={() => setShowIngModal(false)} />
        </View>
      </Modal>

      {/* ADDONS */}
      <Text style={[s.sectionTitleWithTopMargin, { color: theme.text }]}>
        Addons
      </Text>

      <View style={styles.chipRow}>
        {form.addons?.map((ad: string) => (
            <Pill
                key={ad}
                label={ad}
                selected
                onPress={() => {
                    const prev: string[] = form.addons ?? [];
                    update(
                        "addons",
                        prev.filter((x: string) => x !== ad)
                    );
                }}
                style={styles.chip}
            />
        ))}
      </View>

      <TouchableOpacity onPress={() => setShowAddonModal(true)}>
        <Text style={[styles.modalTrigger, { color: theme.accent }]}>
          Select Addons
        </Text>
      </TouchableOpacity>

      {/* ADDON MODAL */}
      <Modal visible={showAddonModal} animationType="slide">
        <View style={[styles.modalContainer, { backgroundColor: theme.background }]}>
          <Text style={[styles.modalTitle, { color: theme.text }]}>
            Select Addons
          </Text>

          <ScrollView contentContainerStyle={styles.chipRow}>
            {addonNames.map(name => (
              <Pill
                key={name}
                label={name}
                selected={form.addons?.includes(name)}
                onPress={() => {
                  const prev = form.addons ?? [];
                  update(
                    "addons",
                    prev.includes(name)
                      ? prev.filter((x: any) => x !== name)
                      : [...prev, name]
                  );
                }}
                style={styles.chip}
              />
            ))}
          </ScrollView>

          <Button title="Done" onPress={() => setShowAddonModal(false)} />
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 10,
  },

  chip: {
    marginBottom: 10,
  },

  modalTrigger: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    marginTop: 6,
  },

  modalContainer: {
    flex: 1,
    padding: 20,
    justifyContent: "flex-start",
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },
});
