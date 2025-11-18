import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  useColorScheme,
  ToastAndroid,
  Alert,
  TouchableOpacity,
  Platform,
} from 'react-native';
import axios from 'axios';

import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';
import { setCategories, clearCategories } from '../../redux/categoriesSlice';
import { setItems, clearItems } from '../../redux/itemsSlice';
import Accordion from '../../components/accordion';
import SubAccordion from '../../components/subaccordion';
import Items from '../../components/item';
import Modal from '../../components/modal';
import ItemDetails from '../../components/itemDetails';
import Button from '../../components/button';

const API = 'http://localhost:4000/api';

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
    accent: '#0b73ff',
  };

  const showToast = (msg: string) => {
    if (Platform.OS === 'android') ToastAndroid.show(msg, ToastAndroid.SHORT);
    else Alert.alert(msg);
  };

  const fetchData = async () => {
    setLoading(true);
    setServerDown(false);

    try {
      const [catRes, itemRes] = await Promise.all([
        axios.get(`${API}/categories`),
        axios.get(`${API}/items`),
      ]);

      const cats = Array.isArray(catRes.data) ? catRes.data : catRes.data?.data;
      const its = Array.isArray(itemRes.data)
        ? itemRes.data
        : itemRes.data?.data;

      if (!Array.isArray(cats) || !Array.isArray(its)) {
        dispatch(clearCategories());
        dispatch(clearItems());
        setServerDown(true);
        showToast('Server returned unexpected data');
      } else {
        dispatch(setCategories(cats));
        dispatch(setItems(its));
      }
    } catch (e) {
      dispatch(clearCategories());
      dispatch(clearItems());
      setServerDown(true);
      showToast('Server unreachable');
    }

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

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.accent} />
          <Text style={[styles.muted, { color: colors.muted, marginTop: 8 }]}>
            Loading…
          </Text>
        </View>
      ) : serverDown ? (
        <View style={styles.center}>
          <Text style={[styles.headerText, { color: colors.text }]}>
            Server offline
          </Text>
          <Text
            style={[
              styles.muted,
              { color: colors.muted, textAlign: 'center', marginTop: 6 },
            ]}
          >
            Start backend or reconnect device, then retry.
          </Text>
          <Button
            title="Retry"
            onPress={fetchData}
            style={{ width: 160, marginTop: 12 }}
          />
        </View>
      ) : (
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
                      openSubcategory === sub.id ? null : sub.id,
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
    alignItems: 'center',
  },
  headerText: { fontSize: 22, fontWeight: '700' },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  muted: { fontSize: 13 },
});
