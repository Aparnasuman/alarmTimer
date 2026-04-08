import { createSlice } from "@reduxjs/toolkit";

const presetSlice = createSlice({
  name: "presets",
  initialState: [],
  reducers: {
    addPreset: (state, action) => {
      state.push(action.payload);
    },
    loadPresets: (state, action) => {
      return action.payload;
    },
    deletePreset: (state, action) => {
      return state.filter((preset) => preset.id !== action.payload);
    },
  },
});

export const { addPreset, loadPresets, deletePreset } = presetSlice.actions;
export default presetSlice.reducer;