import { createSlice, PayloadAction } from "@reduxjs/toolkit"

type Subcategory = { id: number; name: string }
type Category = { id: number; name: string; subcategories: Subcategory[] }

interface CategoriesState {
  data: Category[]
}

const initialState: CategoriesState = {
  data: [],
}

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    setCategories: (state, action: PayloadAction<Category[]>) => {
      state.data = action.payload
    },
    clearCategories: state => {
      state.data = []
    },
  },
})

export const { setCategories, clearCategories } = categoriesSlice.actions
export default categoriesSlice.reducer
