import { createSlice } from '@reduxjs/toolkit';

type StashItem = {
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

type StashState = {
  data: StashItem[];
};

const initialState: StashState = {
  data: [],
};

const stashSlice = createSlice({
  name: 'stash',
  initialState,
  reducers: {
    addToStash: (state, action) => {
      const item = action.payload;

      const existing = state.data.find(i => i.id === item.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.data.push({
          ...item,
          quantity: 1,
        });
      }
    },

    removeFromStash: (state, action) => {
      state.data = state.data.filter(i => i.id !== action.payload);
    },

    increaseQty: (state, action) => {
      const item = state.data.find(i => i.id === action.payload);
      if (item) item.quantity += 1;
    },
    
    // Zero means Delete
    // decreaseQty: (state, action) => {
    //   const item = state.data.find(i => i.id === action.payload);
    //   if (item) {
    //     if (item.quantity > 1) item.quantity -= 1;
    //     else state.data = state.data.filter(i => i.id !== action.payload);
    //   }
    // }

    decreaseQty: (state, action) => {
      const item = state.data.find(i => i.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },
  },
});

export const { addToStash, removeFromStash, increaseQty, decreaseQty } =
  stashSlice.actions;

export default stashSlice.reducer;
