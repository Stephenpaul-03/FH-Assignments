import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  useColorScheme,
  TouchableOpacity
} from 'react-native';

import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';

import Accordion from '../../components/accordion';
import SubAccordion from '../../components/subaccordion';
import Items from '../../components/item';
import Modal from '../../components/modal';
import ItemDetails from '../../components/itemDetails';
import Button from '../../components/button';

import { getMenuData } from "./api";
import ServerStatus from './serverstatus';

export default function ItemsScreen() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  const dispatch = useDispatch<AppDispatch>();

  const categories = useSelector((s: RootState) => s.categories.data);
  const items = useSelector((s: RootState) => s.items.data);

  const [openCategory, setOpenCategory] = useState<number | null>(null);
  const [openSubcategory, setOpenSubcategory] = useState<number | null>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const [loading, setLoading] = useState(false);
  const [serverDown, setServerDown] = useState(false);

  const colors = {
    background: isDark ? '#0b0d0f' : '#f6f7fb',
    text: isDark ? '#e9eef8' : '#1c1d1f',
    muted: isDark ? '#9aa4b2' : '#6b7280',
    border: isDark ? '#1f2937' : '#e7e9ef',
    accent: '#0b73ff'
  };

  const fetchData = async () => {
    setLoading(true);
    const result = await getMenuData(dispatch);
    setServerDown(!result.ok);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const getItemsFor = (cat: string, sub: string | null) =>
    items.filter(i => i.category === cat && i.subcategory === sub);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Text style={[styles.headerText, { color: colors.text }]}>Menu</Text>
        <TouchableOpacity onPress={fetchData}>
          <Text style={{ color: colors.accent, fontWeight: '600' }}>
            Refresh
          </Text>
        </TouchableOpacity>
      </View>
      <ServerStatus
        loading={loading}
        serverDown={serverDown}
        colors={colors}
        onRetry={fetchData}
      />
      {!loading && !serverDown && (
        <ScrollView contentContainerStyle={{ padding: 14 }}>
          {categories.map(cat => (
            <Accordion
              key={cat.id}
              title={cat.name}
              open={openCategory === cat.id}
              onPress={() => {
                setOpenCategory(openCategory === cat.id ? null : cat.id);
                setOpenSubcategory(null);
              }}
            >
              {cat.subcategories.map(sub => (
                <SubAccordion
                  key={sub.id}
                  title={sub.name}
                  open={openSubcategory === sub.id}
                  onPress={() =>
                    setOpenSubcategory(
                      openSubcategory === sub.id ? null : sub.id
                    )
                  }
                >
                  {getItemsFor(cat.name, sub.name).map(item => (
                    <Items
                      key={item.id}
                      name={item.name}
                      cost={item.cost}
                      isveg={item.isVeg}
                      onPress={() => setSelectedItem(item)}
                    />
                  ))}
                </SubAccordion>
              ))}

              {getItemsFor(cat.name, null).map(item => (
                <Items
                  key={item.id}
                  name={item.name}
                  cost={item.cost}
                  isveg={item.isVeg}
                  onPress={() => setSelectedItem(item)}
                />
              ))}
            </Accordion>
          ))}
        </ScrollView>
      )}

      <Modal visible={!!selectedItem} onClose={() => setSelectedItem(null)}>
        {selectedItem && (
          <>
            <ItemDetails item={selectedItem} />
            <View style={{ marginTop: 20 }}>
              <Button title="Close" onPress={() => setSelectedItem(null)} />
            </View>
          </>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    paddingTop: 40,
    paddingBottom: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  headerText: { fontSize: 22, fontWeight: '700' }
});
