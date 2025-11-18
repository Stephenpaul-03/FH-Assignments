import { createSlice, PayloadAction } from "@reduxjs/toolkit"

type Item = {
  id: string | number
  name: string
  category: string
  subcategory: string | null
  isVeg:boolean
  cost: number
  ingredients: string[]
  addons: string[]
  description?: string
}

interface ItemsState {
  data: Item[]
}

const initialState: ItemsState = {
  data: [],
}

const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    setItems: (state, action: PayloadAction<Item[]>) => {
      state.data = action.payload
    },
    clearItems: state => {
      state.data = []
    },
  },
})

export const { setItems, clearItems } = itemsSlice.actions
export default itemsSlice.reducer
