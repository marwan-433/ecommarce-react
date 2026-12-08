import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  counter: 0,
};

export const CounterSlice = createSlice({
  name: "counter",
  initialState,

  reducers: {
    // action creators
    increament: (state) => {
      state.counter++;
    },
    decreament: (state) => {
      state.counter--;
    },
  },
});

// reducer , actions , action creator

export const CounterReducer = CounterSlice.reducer;

export const {decreament , increament} = CounterSlice.actions