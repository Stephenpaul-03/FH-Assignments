import { configureStore } from "@reduxjs/toolkit"
import categoriesReducer from "./categoriesSlice"
import itemsReducer from "./itemsSlice"
import stashReducer from "./basketSlice";

export const store = configureStore({
  reducer: {
    categories: categoriesReducer,
    items: itemsReducer,
    basket: stashReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
