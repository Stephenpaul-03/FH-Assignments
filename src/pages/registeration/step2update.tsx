import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  Modal,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import CustomInput from '../../components/input';
import Dropdown from '../../components/dropdown';
import Pill from '../../components/pills';

import { Step2UpdateProps } from './types';
import { useCrudEntityData } from './usecrudentitydata';

export default function Step2Update({
  s,
  entity,
  form,
  setForm,
  update,
}: Step2UpdateProps) {
  const { categories, subcategories, ingredients, addons, items, loading } =
    useCrudEntityData(entity);

  const [selectedTarget, setSelectedTarget] = useState<string>('');
  const [ingModalVisible, setIngModalVisible] = useState(false);
  const [addonModalVisible, setAddonModalVisible] = useState(false);

  useEffect(() => {
    if (!selectedTarget) return;

    switch (entity) {
      case 'category': {
        const found = categories.find(c => c.name === selectedTarget);
        if (found) {
          setForm({
            name: found.name,
          });
        }
        break;
      }

      case 'subcategory': {
        const found = subcategories.find(sc => sc.name === selectedTarget);
        if (found) {
          setForm({
            name: found.name,
            category: found.category,
          });
        }
        break;
      }

      case 'ingredient': {
        const found = ingredients.find(i => i.name === selectedTarget);
        if (found) {
          setForm({ name: found.name });
        }
        break;
      }

      case 'addon': {
        const found = addons.find(a => a.name === selectedTarget);
        if (found) {
          setForm({ name: found.name });
        }
        break;
      }

      case 'item': {
        const found = items.find(i => i.name === selectedTarget);
        if (found) {
          setForm({
            name: found.name,
            description: found.desc,
            cost: found.cost,
            category: found.category,
            subcategory: found.subcategory || '',
            ingredients: found.ingredients || [],
            addons: found.addons || [],
          });
        }
        break;
      }
    }
  }, [selectedTarget]);

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  const catItems = categories.map(c => ({ label: c.name, value: c.name }));
  const targetOptions = generateUpdateOptions(
    entity,
    categories,
    subcategories,
    ingredients,
    addons,
    items,
  );

  const ingredientOptions = ingredients.map(i => i.name);
  const addonOptions = addons.map(a => a.name);

  const filteredSub = subcategories
    .filter(sc => sc.category === form.category)
    .map(sc => ({ label: sc.name, value: sc.name }));

  function generateUpdateOptions(
    entity: string,
    categories: any[],
    subcategories: any[],
    ingredients: any[],
    addons: any[],
    items: any[],
  ) {
    switch (entity) {
      case 'category':
        return categories.map((c: { name: any }) => ({
          label: c.name,
          value: c.name,
        }));

      case 'subcategory':
        return subcategories.map((sc: { category: any; name: any }) => ({
          label: `${sc.category} → ${sc.name}`,
          value: sc.name,
        }));

      case 'ingredient':
        return ingredients.map((i: { name: any }) => ({
          label: i.name,
          value: i.name,
        }));

      case 'addon':
        return addons.map((a: { name: any }) => ({
          label: a.name,
          value: a.name,
        }));

      case 'item':
        return items.map((i: { name: any }) => ({
          label: i.name,
          value: i.name,
        }));

      default:
        return [];
    }
  }
  console.log('ENTITY:', entity);
  console.log('ITEMS FROM HOOK:', items.length, items);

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
        renderUpdateFields()
      )}
    </>
  );

  function renderUpdateFields() {
    switch (entity) {
      /** CATEGORY */
      case 'category':
        return (
          <>
            <Text style={s.sectionTitleWithTopMargin}>Edit Category</Text>
            <CustomInput
              label="Category name"
              value={form.name}
              onChangeText={v => update('name', v)}
            />
          </>
        );

      /** SUBCATEGORY */
      case 'subcategory':
        return (
          <>
            <Text style={s.sectionTitleWithTopMargin}>Edit Subcategory</Text>

            <Dropdown
              selectedValue={form.category}
              onValueChange={v => update('category', v)}
              items={catItems}
            />

            <CustomInput
              label="Subcategory name"
              value={form.name}
              onChangeText={v => update('name', v)}
            />
          </>
        );

      /** INGREDIENT */
      case 'ingredient':
        return (
          <>
            <Text style={s.sectionTitleWithTopMargin}>Edit Ingredient</Text>

            <CustomInput
              label="Ingredient name"
              value={form.name}
              onChangeText={v => update('name', v)}
            />
          </>
        );

      /** ADDON */
      case 'addon':
        return (
          <>
            <Text style={s.sectionTitleWithTopMargin}>Edit Addon</Text>

            <CustomInput
              label="Addon name"
              value={form.name}
              onChangeText={v => update('name', v)}
            />
          </>
        );

      /** ITEM */
      case 'item':
        return (
          <>
            <Text style={s.sectionTitleWithTopMargin}>Edit Item</Text>

            <CustomInput
              label="Item name"
              value={form.name}
              onChangeText={v => update('name', v)}
            />

            <CustomInput
              label="Description"
              value={form.description}
              onChangeText={v => update('description', v)}
            />

            <CustomInput
              label="Cost"
              value={String(form.cost || '')}
              keyboardType="numeric"
              onChangeText={v => update('cost', Number(v))}
            />

            <Dropdown
              selectedValue={form.category}
              onValueChange={v => {
                update('category', v);
                update('subcategory', '');
              }}
              items={catItems}
            />

            <Dropdown
              selectedValue={form.subcategory}
              onValueChange={v => update('subcategory', v)}
              items={[{ label: 'None', value: '' }, ...filteredSub]}
            />

            {/* INGREDIENTS MULTI-SELECT */}
            <Text style={s.sectionTitleWithTopMargin}>Ingredients</Text>
            <View style={s.pillGroup}>
              {form.ingredients?.map((ing: string) => (
                <Pill
                  key={ing}
                  label={ing}
                  selected={true}
                  onPress={() =>
                    update(
                      'ingredients',
                      form.ingredients.filter((x: string) => x !== ing),
                    )
                  }
                />
              ))}
            </View>

            <TouchableOpacity onPress={() => setIngModalVisible(true)}>
              <Text style={s.button}>Update Ingredients</Text>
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
                          update(
                            'ingredients',
                            prev.filter((x: any) => x !== name),
                          );
                        } else {
                          update('ingredients', [...prev, name]);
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
              {form.addons?.map((ad: string) => (
                <Pill
                  key={ad}
                  label={ad}
                  selected={true}
                  onPress={() =>
                    update(
                      'addons',
                      form.addons.filter((x: string) => x !== ad),
                    )
                  }
                />
              ))}
            </View>

            <TouchableOpacity onPress={() => setAddonModalVisible(true)}>
              <Text style={s.button}>Update Addons</Text>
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
                          update(
                            'addons',
                            prev.filter((x: any) => x !== name),
                          );
                        } else {
                          update('addons', [...prev, name]);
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

      default:
        return <Text>No entity selected</Text>;
    }
  }
}
