import { configureStore } from "@reduxjs/toolkit";
import storage from "./storage";

const store = configureStore({
  reducer: {
    storage
  }
})

export default store;

export type RootState = ReturnType<typeof store.getState>
// export type AppDispatch = typeof store.dispatch