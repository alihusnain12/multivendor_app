import { configureStore } from "@reduxjs/toolkit";
import * as SecureStore from "expo-secure-store";
import { persistReducer, persistStore } from "redux-persist";
import { setupInterceptors } from "../services";
import authReducer from "./Slices/authSlice";

// Custom storage adapter for Expo SecureStore
const secureStorage = {
  async getItem(key: string) {
    // Transform key to be SecureStore compatible
    const safeKey = key.replace(/[^a-zA-Z0-9._-]/g, "_");
    return await SecureStore.getItemAsync(safeKey);
  },
  async setItem(key: string, value: string) {
    // Transform key to be SecureStore compatible
    const safeKey = key.replace(/[^a-zA-Z0-9._-]/g, "_");
    await SecureStore.setItemAsync(safeKey, value);
  },
  async removeItem(key: string) {
    // Transform key to be SecureStore compatible
    const safeKey = key.replace(/[^a-zA-Z0-9._-]/g, "_");
    await SecureStore.deleteItemAsync(safeKey);
  },
};

// Persist configuration
const persistConfig = {
  key: "auth",
  storage: secureStorage,
  whitelist: ["accessToken", "refreshToken", "user"], // Only persist these fields
};

// Create persisted reducer
const persistedAuthReducer = persistReducer(persistConfig, authReducer);

export const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/REGISTER",
        ],
      },
    }),
});

// Set up interceptors after store is created
setupInterceptors(store);

export const persistor = persistStore(store);

// Typed hooks — use these everywhere instead of the plain versions
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
