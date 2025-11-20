import React, { useState } from "react";
import { Text, View, Modal, ScrollView, TouchableOpacity } from "react-native";

import CustomInput from "../../../../components/input";
import Dropdown from "../../../../components/dropdown";
import Pill from "../../../../components/pills";
import { Step2UpdateProps } from "../../utils/types";

export default function Step2UpdateItem({
  s,
  form,
  update,
  categories,
  subcategories,
  ingredients,
  addons,
}: Step2UpdateProps) {
  const [ingVisible, setIngVisible] = useState(false);
  const [addonVisible, setAddonVisible] = useState(false);

  const catItems = categories.map(c => ({ label: c.name, value: c.name }));

  const filteredSub = subcategories
    .filter(sc => sc.category === form.category)
    .map(sc => ({ label: sc.name, value: sc.name }));

  const ingredientOptions = ingredients.map(i => i.name);
  const addonOptions = addons.map(a => a.name);

  return (
    <>
      <Text style={s.sectionTitleWithTopMargin}>Edit Item</Text>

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

      {/* INGREDIENTS */}
      <Text style={s.sectionTitleWithTopMargin}>Ingredients</Text>

      <View style={s.pillGroup}>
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
          />
        ))}
      </View>

      <TouchableOpacity onPress={() => setIngVisible(true)}>
        <Text style={s.button}>Update Ingredients</Text>
      </TouchableOpacity>

      <Modal visible={ingVisible} animationType="slide">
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
                  update(
                    "ingredients",
                    prev.includes(name)
                      ? prev.filter((x:any) => x !== name)
                      : [...prev, name]
                  );
                }}
              />
            ))}
          </ScrollView>

          <TouchableOpacity onPress={() => setIngVisible(false)}>
            <Text style={s.button}>Done</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      {/* ADDONS */}
      <Text style={s.sectionTitleWithTopMargin}>Addons</Text>

      <View style={s.pillGroup}>
        {form.addons?.map((ad:string) => (
          <Pill
            key={ad}
            label={ad}
            selected
            onPress={() =>
              update(
                "addons",
                form.addons.filter((x:any) => x !== ad)
              )
            }
          />
        ))}
      </View>

      <TouchableOpacity onPress={() => setAddonVisible(true)}>
        <Text style={s.button}>Update Addons</Text>
      </TouchableOpacity>

      <Modal visible={addonVisible} animationType="slide">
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
                  update(
                    "addons",
                    prev.includes(name)
                      ? prev.filter((x:any) => x !== name)
                      : [...prev, name]
                  );
                }}
              />
            ))}
          </ScrollView>

          <TouchableOpacity onPress={() => setAddonVisible(false)}>
            <Text style={s.button}>Done</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </>
  );
}
