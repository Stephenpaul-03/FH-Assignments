import { createSlice } from '@reduxjs/toolkit';

type BasketItem = {
  id: string | number;
  name: string;
  cost: number;
  isVeg: boolean;
  category: string;
  subcategory: string | null;
  description?: string;
  ingredients: string[];
  addons: string[];
  quantity: number;
};

type BasketState = {
  data: BasketItem[];
};

const initialState: BasketState = {
  data: [],
};

const BasketSlice = createSlice({
  name: 'basket',
  initialState,
  reducers: {
    addToBasket: (state, action) => {
      const item = action.payload;
      const qty = item.quantity ?? 1;

      const existing = state.data.find(i => i.id === item.id);

      if (existing) {
        existing.quantity += qty;
      } else {
        state.data.push({ ...item, quantity: qty });
      }
    },

    removeFromBasket: (state, action) => {
      state.data = state.data.filter(i => i.id !== action.payload);
    },

    increaseQty: (state, action) => {
      const item = state.data.find(i => i.id === action.payload);
      if (item) item.quantity += 1;
    },

    decreaseQty: (state, action) => {
      const id = action.payload;
      const itemIndex = state.data.findIndex(i => i.id === id);

      if (itemIndex === -1) return;

      const item = state.data[itemIndex];

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.data.splice(itemIndex, 1);
      }
    },

    clearBasket: state => {
      state.data = [];
    },
  },
});

export const {
  addToBasket,
  removeFromBasket,
  increaseQty,
  decreaseQty,
  clearBasket,
} = BasketSlice.actions;

export default BasketSlice.reducer;
