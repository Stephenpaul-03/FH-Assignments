import { configureStore } from "@reduxjs/toolkit";
import { promotionsApi } from "../api/client";

export const store = configureStore({
  reducer: {
    [promotionsApi.reducerPath]: promotionsApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(promotionsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
