import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TimerState {
  redColor: boolean;
  discountEnd: boolean;
}

const initialState: TimerState = {
  redColor: false,
  discountEnd: false,
};

const timerSlice = createSlice({
  name: 'timer',
  initialState,
  reducers: {
    setRedColor: (state, action: PayloadAction<boolean>) => {
      state.redColor = action.payload;
    },
    setDiscountEnd: (state, action: PayloadAction<boolean>) => {
      state.discountEnd = action.payload;
    },
  },
});

export const { setRedColor, setDiscountEnd } = timerSlice.actions;
export default timerSlice.reducer;