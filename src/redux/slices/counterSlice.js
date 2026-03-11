import { createSlice } from '@reduxjs/toolkit';

// helper function
export const counterSlice = createSlice({
  name: 'iCount',
  initialState: {
    kimmat: 5,
  },
  reducers: {
    increment: (state) => {
      state.kimmat += 1;
    },
    decrement: (state) => {
      state.kimmat -= 1;
    },
  },
});

export const { increment, decrement } = counterSlice.actions;
// slice ke reducers se, auto-generated action creators, export ho rahe hain
// action creators : ex: iCount/increment

export default counterSlice.reducer;
// slice ka reducer export ho raha hai, jo Redux store me , register hoga
