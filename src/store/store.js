import { configureStore } from "@reduxjs/toolkit";
import presetReducer from "./presetSlice";

const store = configureStore({
  reducer: {
    presets: presetReducer,
  },
});

export default store;