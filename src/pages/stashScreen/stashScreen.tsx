import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useSelector, useDispatch } from "react-redux";

import { RootState } from "../../redux/store";

import SwipeableRow from "../../components/swipeableRow";
import Items from "../../components/item";
import ItemDetails from "../../components/itemDetails";
import Modal from "../../components/modal";

import {
  decreaseQty,
  increaseQty,
  removeFromStash,
} from "../../redux/stashSlice";

import { useTheme } from "../../utils/usetheme";
import { showToast } from "../../components/toast";

export default function StashScreen() {
  const dispatch = useDispatch();
  const stash = useSelector((s: RootState) => s.stash.data);
  const { theme } = useTheme();

  const [activeItem, setActiveItem] = useState<any>(null);

  const handleSwipe = (item: any) => {
    if (item.quantity > 1) {
      dispatch(decreaseQty(item.id));

      showToast({
        type: "error",
        title: "Reduced",
        message: `Reduced quantity of ${item.name}`,
      });
    } else {
      dispatch(removeFromStash(item.id));

      showToast({
        type: 'error',
        title: "Removed",
        message: `${item.name} removed from stash`,
      });
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Text style={[styles.headerText, { color: theme.text }]}>Stash</Text>
      </View>

      {stash.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={[styles.emptyText, { color: theme.muted }]}>
            Your stash is empty
          </Text>
        </View>
      ) : (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
        >
          {stash.map((item: any) => (
            <SwipeableRow
              key={item.id}
              onSwipeAction={() => handleSwipe(item)}
            >
              <Items
                name={item.name}
                cost={item.cost}
                isveg={item.isVeg}
                onPress={() => setActiveItem(item)}
                quantity={item.quantity}
                onIncrease={() => dispatch(increaseQty(item.id))}
                onDecrease={() => dispatch(decreaseQty(item.id))}
              />
            </SwipeableRow>
          ))}
        </ScrollView>
      )}

      <Modal visible={!!activeItem} onClose={() => setActiveItem(null)}>
        {activeItem && <ItemDetails item={activeItem} />}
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerText: {
    fontSize: 22,
    fontWeight: "700",
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    padding: 14,
  },

  emptyBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
