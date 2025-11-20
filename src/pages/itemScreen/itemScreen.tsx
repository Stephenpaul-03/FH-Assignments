import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';

import Accordion from '../../components/accordion';
import SubAccordion from '../../components/subaccordion';
import Items from '../../components/item';
import Modal from '../../components/modal';
import ItemDetails from '../../components/itemDetails';
import Button from '../../components/button';

import { getMenuData } from './api';
import ServerStatus from './serverstatus';
import { addToStash } from '../../redux/stashSlice';
import { useTheme } from '../../utils/usetheme';
import { showToast } from '../../components/toast';

export default function ItemsScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const { theme } = useTheme();

  const categories = useSelector((s: RootState) => s.categories.data);
  const items = useSelector((s: RootState) => s.items.data);

  const [openCategory, setOpenCategory] = useState<number | null>(null);
  const [openSubcategory, setOpenSubcategory] = useState<number | null>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const [loading, setLoading] = useState(false);
  const [serverDown, setServerDown] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    const result = await getMenuData(dispatch);
    setServerDown(!result.ok);
    setLoading(false);
  };

  useEffect(() => {
    const hasCategories = Array.isArray(categories) && categories.length > 0;
    const hasItems = Array.isArray(items) && items.length > 0;

    if (!hasCategories || !hasItems) {
      fetchData();
    }
  }, []);

  const getItemsFor = (cat: string, sub: string | null) =>
    items.filter(i => i.category === cat && i.subcategory === sub);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Text style={[styles.headerText, { color: theme.text }]}>Menu</Text>

        <TouchableOpacity onPress={fetchData}>
          <Text style={[styles.refreshBtn, { color: theme.accent }]}>
            Refresh
          </Text>
        </TouchableOpacity>
      </View>

      <ServerStatus
        loading={loading}
        serverDown={serverDown}
        onRetry={fetchData}
      />

      {!loading && !serverDown && (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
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

            <View style={styles.modalButtonContainer}>
              <Button
                title="Add to Stash"
                onPress={() => {
                  dispatch(addToStash(selectedItem));
                  showToast({
                    type: 'success',
                    title: 'Added to stash',
                    message: `${selectedItem.name} has been added`,
                  });
                  setSelectedItem(null);
                }}
              />
            </View>
          </>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    paddingTop: 40,
    paddingBottom: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 22,
    fontWeight: '700',
  },
  refreshBtn: {
    fontWeight: '600',
  },
  scrollContainer: {
    padding: 14,
  },
  modalButtonContainer: {
    marginTop: 20,
  },
});
