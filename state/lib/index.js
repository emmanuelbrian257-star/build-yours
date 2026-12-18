import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mode: "dark",
  card: null,
};

export const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    setMode: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
    },
    setCardDetails: (state, action) => {
      state.card = action.payload;
    },
  },
});

export const { setMode, setCardDetails } = globalSlice.actions;
export default globalSlice.reducer;
