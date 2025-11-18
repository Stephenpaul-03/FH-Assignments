import { configureStore } from "@reduxjs/toolkit"
import categoriesReducer from "./categoriesSlice"
import itemsReducer from "./itemsSlice"

export const store = configureStore({
  reducer: {
    categories: categoriesReducer,
    items: itemsReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
