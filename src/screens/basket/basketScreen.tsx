import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { ArrowLeft, Trash2 } from 'lucide-react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../redux/store';
import SwipeableRow from '../../components/swipeableRow';
import Items from '../../components/item';
import ItemDetails from '../../components/itemDetails';
import Modal from '../../components/modal';
import EmptyBasket from './emptyBasket';
import BasketTotals from '../../components/basketTotal';
import ConfirmDialog from '../../components/confirmDialog';
import {
  decreaseQty,
  increaseQty,
  removeFromBasket,
  clearBasket,
} from '../../redux/basketSlice';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../utils/usetheme';
import { showToast } from '../../components/toast';
import { useIsFocused } from '@react-navigation/native';
import { useRef, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BasketScreen() {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { theme } = useTheme();

  const basket = useSelector((s: RootState) => s.basket.data);
  const [activeItem, setActiveItem] = useState<any>(null);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const isFocused = useIsFocused();
  const prevCountRef = useRef(basket.length);
  const handleSwipe = (item: any) => {
    if (item.quantity > 1) {
      dispatch(decreaseQty(item.id));
      showToast({
        type: 'error',
        title: 'Reduced',
        message: `Reduced quantity of ${item.name}`,
      });
    } else {
      dispatch(removeFromBasket(item.id));
      showToast({
        type: 'error',
        title: 'Removed',
        message: `${item.name} removed from basket`,
      });
    }
  };

  const askClearAll = () => {
    setConfirmVisible(true);
  };

  const confirmClear = () => {
    setConfirmVisible(false);
    dispatch(clearBasket());
    showToast({
      type: 'success',
      title: 'Cleared',
      message: 'Basket has been emptied',
    });
  };

  useEffect(() => {
    const prev = prevCountRef.current;
    const now = basket.length;
    if (isFocused && prev > 0 && now === 0) {
      const timeout = setTimeout(() => {
        navigation.navigate('Menu');
      }, 800);

      return () => clearTimeout(timeout);
    }

    prevCountRef.current = now;
  }, [basket.length, isFocused]);

  const totalAmount = basket.reduce(
    (sum, item) => sum + item.cost * item.quantity,
    0,
  );

  const totalCount = basket.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <View style={[styles.screen, { backgroundColor: theme.background }]}>
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <ArrowLeft size={24} color={theme.accent} />
          </TouchableOpacity>

          <Text style={[styles.headerText, { color: theme.text }]}>Basket</Text>

          <TouchableOpacity
            disabled={basket.length === 0}
            onPress={askClearAll}
            style={{ opacity: basket.length === 0 ? 0.3 : 1 }}
          >
            <Trash2 size={22} color={theme.accent} />
          </TouchableOpacity>
        </View>

        {basket.length === 0 ? (
          <EmptyBasket />
        ) : (
          <>
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
            >
              {basket.map((item: any) => (
                <SwipeableRow
                  key={item.id}
                  onSwipeAction={() => handleSwipe(item)}
                >
                  <Items
                    name={item.name}
                    cost={item.cost}
                    isveg={item.isVeg}
                    addons={
                      item.addons?.length
                        ? item.addons.map((a: any) => a.name || a).join(', ')
                        : 'No addons'
                    }
                    onPress={() => setActiveItem(item)}
                    quantity={item.quantity}
                    onIncrease={() => dispatch(increaseQty(item.id))}
                    onDecrease={() => dispatch(decreaseQty(item.id))}
                  />
                </SwipeableRow>
              ))}
            </ScrollView>

            <BasketTotals totalAmount={totalAmount} totalCount={totalCount} />
          </>
        )}

        <Modal visible={!!activeItem} onClose={() => setActiveItem(null)}>
          {activeItem && <ItemDetails item={activeItem} />}
        </Modal>

        <ConfirmDialog
          visible={confirmVisible}
          title="Clear Basket"
          message="Are you sure you want to remove all items?"
          onCancel={() => setConfirmVisible(false)}
          onConfirm={confirmClear}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },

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

  scroll: { flex: 1 },

  scrollContent: { padding: 14 },
});
