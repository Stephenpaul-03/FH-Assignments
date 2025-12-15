import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ShoppingBasket } from 'lucide-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';
import { addToBasket } from '../../redux/basketSlice';
import { useTheme } from '../../utils/usetheme';
import { showToast } from '../../components/toast';
import { getMenuData } from '../../client/api';
import { SafeAreaView } from 'react-native-safe-area-context';
import Modal from '../../components/modal';
import ItemDetails from '../../components/itemDetails';
import Accordion from '../../components/accordion';
import ServerStatus from './serverstatus';
import SubAccordion from '../../components/subaccordion';
import AddToBasketControl from '../../components/basketButton';
import Items from '../../components/item';

export default function MenuScreen() {
  const navigation = useNavigation();
  const dispatch = useDispatch<AppDispatch>();
  const { theme } = useTheme();
  const [qty, setQty] = useState(1);

  const categories = useSelector((s: RootState) => s.categories.data);
  const items = useSelector((s: RootState) => s.items.data);

  const [openCategory, setOpenCategory] = useState<number | null>(null);
  const [openSubcategory, setOpenSubcategory] = useState<number | null>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const [loading, setLoading] = useState(false);
  const [serverDown, setServerDown] = useState(false);

  const [refreshing, setRefreshing] = useState(false);
  const basketCount = useSelector((s: RootState) =>
    s.basket.data.reduce((sum, item) => sum + item.quantity, 0),
  );
  useEffect(() => {
    if (selectedItem !== null) {
      setQty(1);
    }
  }, [selectedItem?.id]);

  const fetchData = async () => {
    setLoading(true);
    const result = await getMenuData(dispatch);
    setServerDown(!result.ok);
    setLoading(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    const result = await getMenuData(dispatch);
    setServerDown(!result.ok);
    setRefreshing(false);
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
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={[styles.screen, { backgroundColor: theme.background }]}>
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <Text style={[styles.headerText, { color: theme.text }]}>Menu</Text>

          <TouchableOpacity
            disabled={basketCount === 0}
            onPress={() => {
              if (basketCount > 0) navigation.navigate('Basket');
            }}
            style={[
              styles.iconButton,
              basketCount === 0 && { opacity: 0.35 },
            ]}
          >
            <View>
              <ShoppingBasket
                size={26}
                color={basketCount === 0 ? theme.muted : theme.accent}
              />

              {basketCount > 0 && (
                <View style={[styles.badge, { backgroundColor: theme.accent }]}>
                  <Text style={styles.badgeText}>{basketCount}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>

        <ServerStatus
          loading={loading}
          serverDown={serverDown}
          onRetry={fetchData}
        />

        {!loading && !serverDown && (
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor={theme.accent}
                colors={[theme.accent]}
              />
            }
          >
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
              <View style={styles.actionRow}>
                <AddToBasketControl
                  quantity={qty}
                  setQuantity={setQty}
                  onAdd={() => {
                    dispatch(addToBasket({ ...selectedItem, quantity: qty }));
                    showToast({
                      type: 'success',
                      title: 'Item Added',
                      message: `${selectedItem.name} x${qty} added`,
                    });
                    setSelectedItem(null);
                  }}
                />
              </View>
            </>
          )}
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    paddingTop: 10,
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
  iconButton: {
    padding: 6,
  },

  badge: {
    position: 'absolute',
    right: -6,
    top: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },

  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },

  scrollContainer: {
    padding: 14,
  },
  modalButtonContainer: {
    marginTop: 20,
  },
  actionRow: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
});
